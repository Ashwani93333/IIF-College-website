package com.iifccms.portal.service.notifications;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.iifccms.portal.entity.admissions.Application;
import com.iifccms.portal.repository.portal.SiteConfigurationRepository;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

/**
 * Sends transactional confirmation emails for online admission applications.
 *
 * <p>Two notifications are dispatched after a successful submission:
 * one acknowledgement to the candidate and one alert to the admissions
 * secretariat. Email delivery is asynchronous and completely non-fatal: a
 * misconfigured SMTP server must never block or roll back an application.</p>
 */
@Service
@RequiredArgsConstructor
public class ApplicationEmailService {

    private static final Logger log = LoggerFactory.getLogger(ApplicationEmailService.class);
    private static final DateTimeFormatter DATE_TIME_FORMAT =
            DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");

    private final JavaMailSender mailSender;
    private final ObjectMapper objectMapper;
    private final SiteConfigurationRepository configurationRepository;
    private final ApplicationPdfService applicationPdfService;

    @Value("${app.mail.enabled:true}")
    private boolean mailEnabled;

    @Value("${spring.mail.username:}")
    private String smtpUsername;

    @Value("${app.mail.from:}")
    private String configuredFromAddress;

    @Value("${app.mail.from-name:IIF College Admissions}")
    private String fromName;

    @Value("${app.mail.admin-address:ashwanikumar93333@gmail.com}")
    private String configuredAdminAddress;

    /**
     * Fire-and-forget dispatch of the candidate acknowledgement and the
     * administration alert. Safe to call from inside a database transaction.
     */
    @Async
    public void sendApplicationSubmittedEmails(Application application) {
        if (application == null) {
            return;
        }
        if (!mailEnabled) {
            log.info("Admission email notifications are disabled (app.mail.enabled=false).");
            return;
        }
        String fromAddress = resolveFromAddress();
        if (isBlank(fromAddress) || isBlank(smtpUsername)) {
            log.warn("Admission email notifications skipped: configure MAIL_USERNAME/MAIL_PASSWORD (and MAIL_FROM if needed) to enable SMTP delivery.");
            return;
        }

        // Render the filled application form once and attach the same copy to
        // both the candidate acknowledgement and the administration alert.
        byte[] filledFormPdf = applicationPdfService.generateApplicationPdf(application);
        String attachmentName = "IIF_Application_" + sanitize(application.getApplicationId()) + ".pdf";
        if (filledFormPdf == null) {
            log.warn("Filled application PDF could not be generated for {}; emails will be sent without attachment.",
                    application.getApplicationId());
        }

        sendSafely(
                fromAddress,
                application.getEmail(),
                "Application Received - " + application.getApplicationId() + " | IIFCCMS Admissions",
                buildCandidateText(application),
                buildCandidateHtml(application),
                filledFormPdf,
                attachmentName
        );

        String adminAddress = resolveAdminAddress();
        if (!isBlank(adminAddress)) {
            sendSafely(
                    fromAddress,
                    adminAddress,
                    "[New Application] " + safe(application.getFullName()) + " - " + application.getApplicationId(),
                    buildAdminText(application),
                    buildAdminHtml(application),
                    filledFormPdf,
                    attachmentName
            );
        } else {
            log.warn("Administration email address is not configured; admin alert was not sent.");
        }
    }

    private String resolveFromAddress() {
        // Prefer explicit MAIL_FROM; otherwise fall back to the authenticated SMTP user.
        String from = !isBlank(configuredFromAddress) ? configuredFromAddress : smtpUsername;
        return from == null ? "" : from.trim();
    }

    private String resolveAdminAddress() {
        String configured = configuredAdminAddress == null ? "" : configuredAdminAddress.trim();
        String fromSettings = configurationRepository.findById("admissions_email")
                .map(config -> config.getConfigValue())
                .map(String::trim)
                .filter(value -> !isBlank(value))
                .orElse("");

        if (isBlank(fromSettings) || fromSettings.equalsIgnoreCase(configured)) {
            return configured;
        }
        if (isBlank(configured)) {
            return fromSettings;
        }
        // Always include the primary institutional recipient alongside any configured setting
        return configured + "," + fromSettings;
    }

    private void sendSafely(String fromAddress, String to, String subject, String plainText, String html,
                            byte[] attachment, String attachmentName) {
        if (isBlank(to)) {
            log.warn("Skipping admission email '{}' because the recipient address is empty.", subject);
            return;
        }
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(new InternetAddress(fromAddress, fromName));
            helper.setTo(InternetAddress.parse(to));
            helper.setSubject(subject);
            helper.setText(plainText, html);
            if (attachment != null && attachment.length > 0 && !isBlank(attachmentName)) {
                helper.addAttachment(attachmentName, new ByteArrayResource(attachment), "application/pdf");
            }
            mailSender.send(message);
            log.info("Admission email '{}' sent to {}{}.", subject, to,
                    attachment == null ? "" : " with filled application PDF attached");
        } catch (Exception ex) {
            // Never propagate: an SMTP outage must not break the public application form.
            log.error("Failed to send admission email '{}' to {}. Reason: {}", subject, to, ex.getMessage(), ex);
        }
    }

    private String sanitize(String value) {
        if (isBlank(value)) {
            return "Candidate";
        }
        String cleaned = value.replaceAll("[^A-Za-z0-9_-]", "_");
        return cleaned.isBlank() ? "Candidate" : cleaned;
    }

    // ------------------------------------------------------------------
    // Candidate acknowledgement
    // ------------------------------------------------------------------

    private String buildCandidateText(Application app) {
        return """
                IIF College of Commerce & Management Studies
                Application Successfully Submitted

                Dear %s,

                Thank you for applying to IIF College of Commerce & Management Studies.
                Your online admission application has been received successfully.

                Application ID : %s
                Candidate      : %s
                Programme      : %s
                Academic Year  : %s
                Submitted On   : %s

                A confirmation has also been sent to the Admissions Secretariat. Please
                keep this Application ID safe and quote it in all future correspondence.
                A copy of your filled application form is attached to this email as a
                PDF for your records. You may also download it from the confirmation
                screen immediately after submission.

                Admissions Office
                IIF College of Commerce & Management Studies
                45 A, Knowledge Park III, Greater Noida 201308, NCR Delhi
                """.formatted(
                candidateSalutation(app),
                safe(app.getApplicationId()),
                safe(app.getFullName()),
                safe(app.getProgramme()),
                safe(app.getAcademicSession()),
                submittedOn(app)
        );
    }

    private String buildCandidateHtml(Application app) {
        String summary = table()
                + row("Application ID", app.getApplicationId())
                + row("Candidate Name", app.getFullName())
                + row("Programme", app.getProgramme())
                + row("Academic Session", app.getAcademicSession())
                + row("Registered Email", app.getEmail())
                + row("Mobile Number", app.getPhoneNumber())
                + row("Submitted On", submittedOn(app))
                + endTable();

        return layout(
                "Application Successfully Submitted",
                """
                        <p style="margin:0 0 14px;font-size:15px;color:#0f172a;">Dear <strong>%s</strong>,</p>
                        <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#334155;">
                          Thank you for applying to <strong>IIF College of Commerce &amp; Management Studies</strong>.
                          Your online admission application has been received successfully and is now with the
                          Admissions Secretariat for review.
                        </p>
                        <div style="background:#ecfdf5;border:1px solid #86efac;border-radius:10px;padding:14px 18px;margin:0 0 20px;">
                          <div style="font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#047857;font-weight:800;">Your Application Reference ID</div>
                          <div style="font-size:24px;font-weight:900;color:#062a36;letter-spacing:.03em;margin-top:4px;">%s</div>
                        </div>
                        %s
                        <p style="margin:20px 0 0;font-size:14px;line-height:1.65;color:#334155;">
                          A copy of your <strong>filled application form is attached to this email as a PDF</strong>
                          for your records. Please keep this Application ID safe and quote it in all future
                          correspondence. You can also download the PDF from the confirmation screen right after submission.
                        </p>
                        <p style="margin:14px 0 0;font-size:14px;line-height:1.65;color:#334155;">
                          Our admissions team will contact you regarding document verification and counseling.
                          For any query, write to <a href="mailto:%s" style="color:#0d5c75;font-weight:700;">%s</a>.
                        </p>
                        """.formatted(
                        safe(app.getFullName()),
                        safe(app.getApplicationId()),
                        summary,
                        safe(resolveAdminAddress()),
                        safe(resolveAdminAddress())
                )
        );
    }

    // ------------------------------------------------------------------
    // Administration alert
    // ------------------------------------------------------------------

    private String buildAdminText(Application app) {
        return """
                New Admission Application Received
                ==================================

                Application ID : %s
                Candidate      : %s %s
                Programme      : %s (%s)
                Submitted On   : %s

                Contact        : %s | %s
                Date of Birth  : %s
                Gender         : %s
                Category       : %s
                Father         : %s
                Mother         : %s
                Address        : %s

                Academics      : 10th %s%% | 12th %s%% (%s / %s)
                Scholarship    : %s
                Payment        : %s %s | Txn: %s | Rs. %s

                Log in to the IIFCCMS Admin Panel to review the complete dossier,
                verify documents and update the admission status.

                The filled application form submitted by the candidate is attached
                to this email as a PDF.
                """.formatted(
                safe(app.getApplicationId()),
                safe(app.getCandidateTitle()),
                safe(app.getFullName()),
                safe(app.getProgramme()),
                safe(app.getAcademicSession()),
                submittedOn(app),
                safe(app.getEmail()),
                safe(app.getPhoneNumber()),
                formatDate(app.getDateOfBirth()),
                safe(app.getGender()),
                safe(app.getCategory()),
                safe(app.getFatherName()),
                safe(app.getMotherName()),
                safe(app.getMailingAddress()),
                plainNumber(app.getTenthPercentage()),
                plainNumber(app.getTwelfthPercentage()),
                safe(app.getTwelfthBoard()),
                safe(app.getTwelfthStream()),
                safe(app.getScholarshipApplied()),
                safe(app.getPaymentMode()),
                safe(app.getPaymentDate()),
                safe(app.getTxnRefNumber()),
                safe(app.getAmountPaid())
        );
    }

    private String buildAdminHtml(Application app) {
        String overview = table()
                + row("Application ID", app.getApplicationId())
                + row("Candidate Name", app.getFullName())
                + row("Programme", app.getProgramme())
                + row("Academic Session", app.getAcademicSession())
                + row("Submitted On", submittedOn(app))
                + row("Admission Pathway", app.getWrittenExam())
                + row("Entrance Roll / Score", joinValues(" / ", app.getExamRollNo(), app.getExamScore()))
                + endTable();

        String personal = table()
                + row("Email", app.getEmail())
                + row("Mobile", app.getPhoneNumber())
                + row("Alternate Phone", app.getAlternatePhone())
                + row("Date of Birth", formatDate(app.getDateOfBirth()))
                + row("Age", app.getAge())
                + row("Gender", app.getGender())
                + row("Category", app.getCategory())
                + row("Nationality", app.getNationality())
                + row("Marital Status", app.getMaritalStatus())
                + row("Father's Name", app.getFatherName())
                + row("Father's Designation", app.getFatherDesignation())
                + row("Mother's Name", app.getMotherName())
                + row("Mother's Profession", app.getMotherProfession())
                + row("Mailing Address", app.getMailingAddress())
                + row("Permanent Address", app.getPermanentAddress())
                + row("Aadhaar", maskAadhaar(app.getAadharNumber()))
                + endTable();

        String academics = table()
                + row("10th Percentage", plainNumber(app.getTenthPercentage()))
                + row("12th Board", app.getTwelfthBoard())
                + row("12th Percentage", plainNumber(app.getTwelfthPercentage()))
                + row("12th Stream", app.getTwelfthStream())
                + row("Scholarship Concession", app.getScholarshipApplied())
                + endTable();

        String fee = table()
                + row("Payment Mode", app.getPaymentMode())
                + row("Payment Date", app.getPaymentDate())
                + row("Bank / Branch", joinValues(" / ", app.getBankName(), app.getBranchName()))
                + row("Transaction Reference", app.getTxnRefNumber())
                + row("Amount Paid", app.getAmountPaid())
                + row("Sponsored / NRI", app.getIsSponsored() != null && app.getIsSponsored() ? "Yes" : "No")
                + row("Weightage Claimed", formatWeightage(app.getWeightageJson()))
                + endTable();

        String partB = table()
                + row("Extracurricular Activities", app.getExtracurricular())
                + row("Distinctions & Awards", app.getAwards())
                + row("Statement of Purpose", app.getStatementOfPurpose())
                + row("Additional Information", app.getAdditionalInfo())
                + row("Reference 1", joinValues(" | ", app.getRef1Name(), app.getRef1Designation(), app.getRef1Org(), app.getRef1Contact()))
                + row("Reference 2", joinValues(" | ", app.getRef2Name(), app.getRef2Designation(), app.getRef2Org(), app.getRef2Contact()))
                + row("Declaration Accepted", Boolean.TRUE.equals(app.getDeclarationAccepted()) ? "Yes" : "No")
                + row("Declaration Date", app.getDeclarationDate())
                + endTable();

        return layout(
                "New Admission Application Received",
                """
                        <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#334155;">
                          A new online application has been submitted on the public portal and is now awaiting
                          scrutiny in the Admissions Secretariat.
                        </p>
                        <h2 style="margin:22px 0 8px;font-size:15px;color:#062a36;">Programme &amp; Submission</h2>
                        %s
                        <h2 style="margin:22px 0 8px;font-size:15px;color:#062a36;">Personal &amp; Contact Details</h2>
                        %s
                        <h2 style="margin:22px 0 8px;font-size:15px;color:#062a36;">Academics</h2>
                        %s
                        <h2 style="margin:22px 0 8px;font-size:15px;color:#062a36;">Fee, ID &amp; Category</h2>
                        %s
                        <h2 style="margin:22px 0 8px;font-size:15px;color:#062a36;">Part B &amp; References</h2>
                        %s
                        <p style="margin:22px 0 0;font-size:13px;color:#64748b;">
                          The filled application form submitted by the candidate is attached to this email as a PDF.
                          Log in to the IIFCCMS Admin Panel to open the complete dossier and update the status.
                        </p>
                        """.formatted(overview, personal, academics, fee, partB)
        );
    }

    // ------------------------------------------------------------------
    // HTML helpers
    // ------------------------------------------------------------------

    private String layout(String heading, String body) {
        return """
                <!DOCTYPE html>
                <html><body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">
                  <div style="max-width:680px;margin:0 auto;padding:24px 14px;">
                    <div style="background:#062a36;border-radius:14px 14px 0 0;padding:22px 26px;color:#ffffff;">
                      <div style="font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#c59b27;font-weight:800;">IIF College of Commerce &amp; Management Studies</div>
                      <div style="font-size:22px;font-weight:900;margin-top:6px;">%s</div>
                      <div style="font-size:11px;color:#cbd5e1;margin-top:4px;">Affiliated to Chaudhary Charan Singh University, Meerut</div>
                    </div>
                    <div style="background:#ffffff;padding:26px;border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;">
                      %s
                    </div>
                    <div style="text-align:center;font-size:11px;color:#64748b;line-height:1.6;padding:16px 8px;">
                      45 A, Knowledge Park III, Greater Noida 201308, NCR Delhi<br/>
                      Admissions Helpdesk: <a href="mailto:%s" style="color:#0d5c75;">%s</a>
                    </div>
                  </div>
                </body></html>
                """.formatted(heading, body, safe(resolveAdminAddress()), safe(resolveAdminAddress()));
    }

    private String table() {
        return "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" "
                + "style=\"width:100%;border:1px solid #e2e8f0;border-collapse:collapse;border-radius:8px;overflow:hidden;margin-bottom:4px;\">";
    }

    private String endTable() {
        return "</table>";
    }

    private String row(String label, String value) {
        String display = isBlank(value) ? "&mdash;" : escapeHtml(value);
        return "<tr>"
                + "<td style=\"padding:9px 12px;border-bottom:1px solid #e2e8f0;background:#f8fafc;font-size:12px;font-weight:700;color:#475569;width:36%;\">" + escapeHtml(label) + "</td>"
                + "<td style=\"padding:9px 12px;border-bottom:1px solid #e2e8f0;font-size:12px;color:#0f172a;\">" + display + "</td>"
                + "</tr>";
    }

    private String candidateSalutation(Application app) {
        return (isBlank(app.getCandidateTitle()) ? "" : app.getCandidateTitle() + " ") + safe(app.getFullName());
    }

    private String submittedOn(Application app) {
        return app.getSubmittedAt() == null ? "Just now" : app.getSubmittedAt().format(DATE_TIME_FORMAT);
    }

    private String formatDate(LocalDate value) {
        return value == null ? null : value.format(DateTimeFormatter.ofPattern("dd MMM yyyy"));
    }

    private String maskAadhaar(String value) {
        if (isBlank(value)) {
            return null;
        }
        String digits = value.replaceAll("\\D", "");
        if (digits.length() == 12) {
            return "XXXX XXXX " + digits.substring(8);
        }
        return value;
    }

    private String joinValues(String delimiter, String... values) {
        List<String> parts = new ArrayList<>();
        for (String value : values) {
            if (!isBlank(value)) {
                parts.add(value.trim());
            }
        }
        return parts.isEmpty() ? null : String.join(delimiter, parts);
    }

    private String formatWeightage(String json) {
        JsonNode root = parseJson(json);
        if (root == null || !root.isArray() || root.isEmpty()) {
            return null;
        }
        List<String> items = new ArrayList<>();
        root.forEach(node -> {
            String text = node.asText("").trim();
            if (!text.isEmpty()) {
                items.add(text);
            }
        });
        return items.isEmpty() ? null : String.join("; ", items);
    }

    private JsonNode parseJson(String json) {
        if (isBlank(json)) {
            return null;
        }
        try {
            return objectMapper.readTree(json);
        } catch (Exception ex) {
            return null;
        }
    }

    private String plainNumber(Object value) {
        if (value == null) {
            return null;
        }
        String text = String.valueOf(value).trim();
        return text.isEmpty() ? null : text;
    }

    private String safe(String value) {
        return value == null ? "" : value.trim();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private String escapeHtml(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;")
                .replace("\n", "<br/>");
    }
}
