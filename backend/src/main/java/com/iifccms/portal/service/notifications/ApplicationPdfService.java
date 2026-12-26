package com.iifccms.portal.service.notifications;

import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.Image;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.ColumnText;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfPageEventHelper;
import com.lowagie.text.pdf.PdfWriter;
import com.iifccms.portal.entity.admissions.Application;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Base64;
import java.util.List;

/**
 * Renders a print-ready copy of a submitted admission application as a PDF.
 *
 * <p>The generated document is attached to the candidate acknowledgement and
 * the administration alert so both parties retain an identical copy of the
 * filled form without depending on the browser's client-side PDF tooling.</p>
 */
@Service
@RequiredArgsConstructor
public class ApplicationPdfService {

    private static final Logger log = LoggerFactory.getLogger(ApplicationPdfService.class);

    private static final Color NAVY = new Color(6, 42, 54);
    private static final Color TEAL = new Color(13, 92, 117);
    private static final Color GOLD = new Color(197, 155, 39);
    private static final Color LABEL_BG = new Color(241, 245, 249);
    private static final Color BORDER = new Color(203, 213, 225);
    private static final Color TEXT = new Color(15, 23, 42);
    private static final Color MUTED = new Color(100, 116, 139);

    private static final Font HEADER_FONT = new Font(Font.HELVETICA, 15, Font.BOLD, Color.WHITE);
    private static final Font HEADER_SUB = new Font(Font.HELVETICA, 8.5f, Font.NORMAL, new Color(226, 232, 240));
    private static final Font SECTION_FONT = new Font(Font.HELVETICA, 10, Font.BOLD, Color.WHITE);
    private static final Font LABEL_FONT = new Font(Font.HELVETICA, 8.5f, Font.BOLD, new Color(71, 85, 105));
    private static final Font VALUE_FONT = new Font(Font.HELVETICA, 9, Font.NORMAL, TEXT);
    private static final Font SMALL_FONT = new Font(Font.HELVETICA, 8, Font.NORMAL, MUTED);
    private static final Font TABLE_HEAD_FONT = new Font(Font.HELVETICA, 8.5f, Font.BOLD, Color.WHITE);
    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("dd MMM yyyy");
    private static final DateTimeFormatter DATETIME_FMT = DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a");

    private final ObjectMapper objectMapper;

    /**
     * Builds the filled application form. Returns {@code null} if rendering
     * fails so callers can still send the email without an attachment.
     */
    public byte[] generateApplicationPdf(Application application) {
        if (application == null) {
            return null;
        }
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4, 34, 34, 46, 44);
            PdfWriter writer = PdfWriter.getInstance(document, out);
            writer.setPageEvent(new FooterEvent());
            document.open();

            addHeader(document, application);
            addApplicantImages(document, application);

            addSection(document, "1. Programme & Submission Details");
            PdfPTable programme = formTable();
            addRow(programme, "Application ID", application.getApplicationId());
            addRow(programme, "Academic Session", application.getAcademicSession());
            addRow(programme, "Programme Applied", joinNonBlank(" / ",
                    application.getProgramme(), courseTitle(application)));
            addRow(programme, "Admission Pathway", application.getWrittenExam());
            addRow(programme, "Entrance Roll Number", application.getExamRollNo());
            addRow(programme, "Entrance Score", application.getExamScore());
            addRow(programme, "Submitted On", formatDateTime(application));
            document.add(programme);

            addSection(document, "2. Personal & Guardian Details");
            PdfPTable personal = formTable();
            addRow(personal, "Candidate Title", application.getCandidateTitle());
            addRow(personal, "Full Name", application.getFullName());
            addRow(personal, "Father's / Husband's Name", application.getFatherName());
            addRow(personal, "Father's Designation / Occupation", application.getFatherDesignation());
            addRow(personal, "Mother's Name", application.getMotherName());
            addRow(personal, "Mother's Profession", application.getMotherProfession());
            addRow(personal, "Date of Birth", formatDate(application.getDateOfBirth()));
            addRow(personal, "Age", application.getAge());
            addRow(personal, "Gender", application.getGender());
            addRow(personal, "Category", application.getCategory());
            addRow(personal, "Nationality", application.getNationality());
            addRow(personal, "Marital Status", application.getMaritalStatus());
            addRow(personal, "Aadhaar Number", maskAadhaar(application.getAadharNumber()));
            addRow(personal, "Sponsored / NRI", Boolean.TRUE.equals(application.getIsSponsored()) ? "Yes" : "No");
            addBlock(personal, "Father's Address", application.getFatherAddress());
            document.add(personal);

            addSection(document, "3. Contact Information");
            PdfPTable contact = formTable();
            addRow(contact, "Registered E-mail", application.getEmail());
            addRow(contact, "Mobile Number", application.getPhoneNumber());
            addRow(contact, "Alternate Phone", application.getAlternatePhone());
            addRow(contact, "Parent / Guardian Name", application.getParentName());
            addRow(contact, "Parent / Guardian Phone", application.getParentPhone());
            addBlock(contact, "Mailing Address", application.getMailingAddress());
            addBlock(contact, "Permanent Address", application.getPermanentAddress());
            document.add(contact);

            addSection(document, "4. Academic Record & Eligibility");
            PdfPTable academic = formTable();
            addRow(academic, "10th Percentage", formatNumber(application.getTenthPercentage()));
            addRow(academic, "12th Board", application.getTwelfthBoard());
            addRow(academic, "12th Percentage", formatNumber(application.getTwelfthPercentage()));
            addRow(academic, "12th Stream", application.getTwelfthStream());
            document.add(academic);

            addExaminations(document, application.getExaminationsJson());

            addSection(document, "5. Occupation & Weightage Claimed");
            PdfPTable occupation = formTable();
            addBlock(occupation, "Occupation Details", formatOccupations(application.getOccupationsJson()));
            addBlock(occupation, "Weightage Claimed", formatWeightage(application.getWeightageJson()));
            document.add(occupation);

            addSection(document, "6. Fee, ID & Category");
            PdfPTable fee = formTable();
            addRow(fee, "Payment Mode", application.getPaymentMode());
            addRow(fee, "Payment Date", application.getPaymentDate());
            addRow(fee, "Bank Name", application.getBankName());
            addRow(fee, "Branch Name", application.getBranchName());
            addRow(fee, "Transaction Reference", application.getTxnRefNumber());
            addRow(fee, "Amount Paid", isBlank(application.getAmountPaid()) ? null : "Rs. " + application.getAmountPaid());
            addRow(fee, "Scholarship Concession", application.getScholarshipApplied());
            addRow(fee, "Scholarship Percentage", formatNumber(application.getScholarshipPercentage()) == null
                    ? null : formatNumber(application.getScholarshipPercentage()) + "%");
            document.add(fee);

            addSection(document, "7. Part B - Qualitative Details");
            PdfPTable partB = formTable();
            addBlock(partB, "14. Major Extracurricular Activities", application.getExtracurricular());
            addBlock(partB, "15. Distinctions & Awards", application.getAwards());
            addBlock(partB, "16. Why do you wish to join this programme?", application.getStatementOfPurpose());
            addBlock(partB, "17. Additional Information", application.getAdditionalInfo());
            document.add(partB);

            addSection(document, "8. References");
            PdfPTable references = formTable();
            addRow(references, "Reference 1 - Name", application.getRef1Name());
            addRow(references, "Reference 1 - Designation / Organisation",
                    joinNonBlank(" • ", application.getRef1Designation(), application.getRef1Org()));
            addRow(references, "Reference 1 - Contact", application.getRef1Contact());
            addRow(references, "Reference 2 - Name", application.getRef2Name());
            addRow(references, "Reference 2 - Designation / Organisation",
                    joinNonBlank(" • ", application.getRef2Designation(), application.getRef2Org()));
            addRow(references, "Reference 2 - Contact", application.getRef2Contact());
            document.add(references);

            addSection(document, "9. Declaration");
            PdfPTable declaration = formTable();
            addRow(declaration, "Declaration Accepted",
                    Boolean.TRUE.equals(application.getDeclarationAccepted()) ? "Yes" : "No");
            addRow(declaration, "Declaration Date", application.getDeclarationDate());
            addRow(declaration, "Application Status", application.getStatus());
            document.add(declaration);

            Paragraph note = new Paragraph(
                    "This is a system-generated copy of the online admission application submitted to "
                            + "IIF College of Commerce & Management Studies. Please quote the Application ID "
                            + "in all future correspondence with the Admissions Secretariat.",
                    SMALL_FONT);
            note.setSpacingBefore(10);
            document.add(note);

            document.close();
            return out.toByteArray();
        } catch (Exception ex) {
            log.error("Unable to render application PDF for {}: {}",
                    application.getApplicationId(), ex.getMessage());
            return null;
        }
    }

    // ------------------------------------------------------------------
    // Layout helpers
    // ------------------------------------------------------------------

    private void addHeader(Document document, Application application) {
        PdfPTable header = new PdfPTable(1);
        header.setWidthPercentage(100);
        header.setSpacingAfter(10);

        PdfPCell cell = new PdfPCell();
        cell.setBackgroundColor(NAVY);
        cell.setPadding(14);
        cell.setBorder(0);

        Paragraph name = new Paragraph("IIF COLLEGE OF COMMERCE & MANAGEMENT STUDIES", HEADER_FONT);
        name.setSpacingAfter(2);
        cell.addElement(name);
        cell.addElement(new Paragraph("Affiliated to Chaudhary Charan Singh University, Meerut  |  NAAC A++ Accredited", HEADER_SUB));
        cell.addElement(new Paragraph("45 A, Knowledge Park III, Greater Noida 201308, NCR Delhi", HEADER_SUB));
        header.addCell(cell);

        PdfPCell title = new PdfPCell(new Paragraph("ONLINE ADMISSION APPLICATION FORM", new Font(Font.HELVETICA, 11, Font.BOLD, GOLD)));
        title.setBackgroundColor(TEAL);
        title.setPadding(8);
        title.setBorder(0);
        title.setHorizontalAlignment(Element.ALIGN_CENTER);
        header.addCell(title);

        document.add(header);
    }

    private void addApplicantImages(Document document, Application application) throws Exception {
        Image photo = toImage(application.getPhotoUrl());
        Image signature = toImage(application.getSignatureUrl());
        if (photo == null && signature == null) {
            return;
        }
        PdfPTable table = new PdfPTable(new float[]{1, 1});
        table.setWidthPercentage(100);
        table.setSpacingAfter(10);

        PdfPCell photoCell = new PdfPCell();
        photoCell.setPadding(6);
        photoCell.setBorderColor(BORDER);
        photoCell.addElement(new Paragraph("Photograph", LABEL_FONT));
        if (photo != null) {
            photo.scaleToFit(90, 110);
            photoCell.addElement(photo);
        } else {
            photoCell.addElement(new Paragraph("On file", SMALL_FONT));
        }
        table.addCell(photoCell);

        PdfPCell signCell = new PdfPCell();
        signCell.setPadding(6);
        signCell.setBorderColor(BORDER);
        signCell.addElement(new Paragraph("Candidate Signature", LABEL_FONT));
        if (signature != null) {
            signature.scaleToFit(180, 70);
            signCell.addElement(signature);
        } else {
            signCell.addElement(new Paragraph("On file", SMALL_FONT));
        }
        table.addCell(signCell);

        document.add(table);
    }

    private Image toImage(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        if (!trimmed.startsWith("data:image")) {
            // Remote or backend file URLs are not fetched server-side.
            return null;
        }
        try {
            String base64 = trimmed.substring(trimmed.indexOf(",") + 1);
            return Image.getInstance(Base64.getDecoder().decode(base64));
        } catch (Exception ex) {
            return null;
        }
    }

    private void addSection(Document document, String title) throws Exception {
        PdfPTable table = new PdfPTable(1);
        table.setWidthPercentage(100);
        table.setSpacingBefore(10);
        table.setSpacingAfter(2);
        PdfPCell cell = new PdfPCell(new Paragraph(title, SECTION_FONT));
        cell.setBackgroundColor(TEAL);
        cell.setPadding(6);
        cell.setBorder(0);
        table.addCell(cell);
        document.add(table);
    }

    private PdfPTable formTable() {
        PdfPTable table = new PdfPTable(new float[]{1.05f, 2.15f});
        table.setWidthPercentage(100);
        table.setSpacingAfter(2);
        return table;
    }

    private void addRow(PdfPTable table, String label, String value) {
        PdfPCell labelCell = new PdfPCell(new Paragraph(label, LABEL_FONT));
        labelCell.setBackgroundColor(LABEL_BG);
        labelCell.setPadding(5);
        labelCell.setBorderColor(BORDER);
        table.addCell(labelCell);

        PdfPCell valueCell = new PdfPCell(new Paragraph(isBlank(value) ? "-" : value, VALUE_FONT));
        valueCell.setPadding(5);
        valueCell.setBorderColor(BORDER);
        table.addCell(valueCell);
    }

    private void addBlock(PdfPTable table, String label, String value) {
        PdfPCell labelCell = new PdfPCell(new Paragraph(label, LABEL_FONT));
        labelCell.setBackgroundColor(LABEL_BG);
        labelCell.setPadding(5);
        labelCell.setBorderColor(BORDER);
        labelCell.setColspan(2);
        table.addCell(labelCell);

        PdfPCell valueCell = new PdfPCell(new Paragraph(isBlank(value) ? "-" : value, VALUE_FONT));
        valueCell.setPadding(6);
        valueCell.setBorderColor(BORDER);
        valueCell.setColspan(2);
        table.addCell(valueCell);
    }

    private void addExaminations(Document document, String examinationsJson) throws Exception {
        JsonNode root = parseJson(examinationsJson);
        if (root == null || !root.isArray() || root.isEmpty()) {
            return;
        }
        PdfPTable table = new PdfPTable(new float[]{1.3f, 2.2f, 0.8f, 1.0f, 1.0f});
        table.setWidthPercentage(100);
        table.setSpacingBefore(6);
        table.setSpacingAfter(4);
        for (String head : List.of("Examination", "Board / School", "Year", "Division", "Percentage")) {
            PdfPCell cell = new PdfPCell(new Paragraph(head, TABLE_HEAD_FONT));
            cell.setBackgroundColor(TEAL);
            cell.setPadding(5);
            cell.setBorderColor(BORDER);
            table.addCell(cell);
        }
        for (JsonNode exam : root) {
            addTableValue(table, text(exam, "exam"), Element.ALIGN_LEFT);
            addTableValue(table, text(exam, "board"), Element.ALIGN_LEFT);
            addTableValue(table, text(exam, "year"), Element.ALIGN_CENTER);
            addTableValue(table, text(exam, "division"), Element.ALIGN_CENTER);
            addTableValue(table, text(exam, "percentage"), Element.ALIGN_CENTER);
        }
        document.add(table);
    }

    private void addTableValue(PdfPTable table, String value, int alignment) {
        PdfPCell cell = new PdfPCell(new Paragraph(isBlank(value) ? "-" : value, VALUE_FONT));
        cell.setPadding(5);
        cell.setBorderColor(BORDER);
        cell.setHorizontalAlignment(alignment);
        table.addCell(cell);
    }

    private String formatOccupations(String json) {
        JsonNode root = parseJson(json);
        if (root == null || !root.isArray() || root.isEmpty()) {
            return "None (Fresher / Student)";
        }
        StringBuilder sb = new StringBuilder();
        for (JsonNode node : root) {
            if (sb.length() > 0) {
                sb.append('\n');
            }
            String line = joinNonBlank(" • ",
                    text(node, "employer"), text(node, "designation"), text(node, "period"));
            sb.append(line == null ? "-" : line);
        }
        return sb.toString();
    }

    private String formatWeightage(String json) {
        JsonNode root = parseJson(json);
        if (root == null || !root.isArray() || root.isEmpty()) {
            return "None";
        }
        StringBuilder sb = new StringBuilder();
        root.forEach(node -> {
            String text = node.asText("").trim();
            if (!text.isEmpty()) {
                if (sb.length() > 0) {
                    sb.append('\n');
                }
                sb.append("• ").append(text);
            }
        });
        return sb.length() == 0 ? "None" : sb.toString();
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

    private String text(JsonNode node, String field) {
        JsonNode value = node.get(field);
        return value == null || value.isNull() ? null : value.asText();
    }

    // ------------------------------------------------------------------
    // Value formatting
    // ------------------------------------------------------------------

    private String courseTitle(Application application) {
        try {
            return application.getCourse() == null ? null : application.getCourse().getTitle();
        } catch (Exception ex) {
            return null;
        }
    }

    private String formatDateTime(Application application) {
        return application.getSubmittedAt() == null ? "Just now" : application.getSubmittedAt().format(DATETIME_FMT);
    }

    private String formatDate(LocalDate value) {
        return value == null ? null : value.format(DATE_FMT);
    }

    private String formatNumber(BigDecimal value) {
        if (value == null) {
            return null;
        }
        return value.stripTrailingZeros().toPlainString();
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

    private String joinNonBlank(String delimiter, String... values) {
        StringBuilder sb = new StringBuilder();
        for (String value : values) {
            if (!isBlank(value)) {
                if (sb.length() > 0) {
                    sb.append(delimiter);
                }
                sb.append(value.trim());
            }
        }
        return sb.length() == 0 ? null : sb.toString();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private static class FooterEvent extends PdfPageEventHelper {
        @Override
        public void onEndPage(PdfWriter writer, Document document) {
            ColumnText.showTextAligned(
                    writer.getDirectContent(),
                    Element.ALIGN_CENTER,
                    new Phrase("IIFCCMS • Online Admission Application • Page " + writer.getPageNumber(), SMALL_FONT),
                    (document.left() + document.right()) / 2,
                    document.bottom() - 18,
                    0);
        }
    }
}
