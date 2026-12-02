package com.iifccms.portal.entity.admissions;


import com.iifccms.portal.entity.courses.Course;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZonedDateTime;

@Entity
@Table(name = "applications")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "application_id", length = 50, unique = true, nullable = false)
    private String applicationId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "course_id")
    private Course course;

    // Step 1: Programme & Session
    @Column(name = "academic_session", length = 40)
    private String academicSession;

    @Column(name = "programme", length = 40)
    private String programme;

    @Column(name = "written_exam", length = 50)
    private String writtenExam;

    @Column(name = "exam_roll_no", length = 60)
    private String examRollNo;

    @Column(name = "exam_score", length = 40)
    private String examScore;

    // Step 2: Personal Details
    @Column(name = "photo_url", columnDefinition = "TEXT")
    private String photoUrl;

    @Column(name = "candidate_title", length = 20)
    private String candidateTitle;

    @Column(name = "full_name", length = 120, nullable = false)
    private String fullName;

    @Column(name = "father_name", length = 120)
    private String fatherName;

    @Column(name = "father_designation", length = 120)
    private String fatherDesignation;

    @Column(name = "father_address", columnDefinition = "TEXT")
    private String fatherAddress;

    @Column(name = "mother_name", length = 120)
    private String motherName;

    @Column(name = "mother_profession", length = 120)
    private String motherProfession;

    @Column(length = 60)
    private String nationality;

    @Column(name = "marital_status", length = 30)
    private String maritalStatus;

    @Column(length = 20)
    private String gender;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(length = 10)
    private String age;

    @Column(length = 30)
    private String category;

    // Step 3: Contact Information
    @Column(length = 120, nullable = false)
    private String email;

    @Column(name = "phone_number", length = 20, nullable = false)
    private String phoneNumber;

    @Column(name = "alternate_phone", length = 20)
    private String alternatePhone;

    @Column(name = "parent_name", length = 120)
    private String parentName;

    @Column(name = "parent_phone", length = 20)
    private String parentPhone;

    @Column(name = "mailing_address", columnDefinition = "TEXT")
    private String mailingAddress;

    @Column(name = "permanent_address", columnDefinition = "TEXT")
    private String permanentAddress;

    @Column(name = "address_line", columnDefinition = "TEXT")
    private String addressLine;

    @Column(length = 80)
    private String city;

    @Column(length = 80)
    private String state;

    @Column(length = 10)
    private String pincode;

    // Step 4: Academics & Occupation
    @Column(name = "tenth_percentage", precision = 5, scale = 2)
    private BigDecimal tenthPercentage;

    @Column(name = "twelfth_board", length = 100)
    private String twelfthBoard;

    @Column(name = "twelfth_percentage", precision = 5, scale = 2)
    private BigDecimal twelfthPercentage;

    @Column(name = "twelfth_stream", length = 50)
    private String twelfthStream;

    @Column(name = "examinations_json", columnDefinition = "TEXT")
    private String examinationsJson;

    @Column(name = "has_occupation")
    private Boolean hasOccupation;

    @Column(name = "occupations_json", columnDefinition = "TEXT")
    private String occupationsJson;

    // Step 5: Fee, ID & Category
    @Column(name = "payment_mode", length = 40)
    private String paymentMode;

    @Column(name = "payment_date", length = 30)
    private String paymentDate;

    @Column(name = "bank_name", length = 120)
    private String bankName;

    @Column(name = "branch_name", length = 120)
    private String branchName;

    @Column(name = "txn_ref_number", length = 100)
    private String txnRefNumber;

    @Column(name = "amount_paid", length = 30)
    private String amountPaid;

    @Column(name = "aadhar_number", length = 25)
    private String aadharNumber;

    @Column(name = "is_sponsored")
    private Boolean isSponsored;

    @Column(name = "weightage_json", columnDefinition = "TEXT")
    private String weightageJson;

    // Step 6: Part B (Qualitative & References)
    @Column(columnDefinition = "TEXT")
    private String extracurricular;

    @Column(columnDefinition = "TEXT")
    private String awards;

    @Column(name = "statement_of_purpose", columnDefinition = "TEXT")
    private String statementOfPurpose;

    @Column(name = "additional_info", columnDefinition = "TEXT")
    private String additionalInfo;

    @Column(name = "ref1_name", length = 120)
    private String ref1Name;

    @Column(name = "ref1_designation", length = 120)
    private String ref1Designation;

    @Column(name = "ref1_org", length = 150)
    private String ref1Org;

    @Column(name = "ref1_contact", length = 40)
    private String ref1Contact;

    @Column(name = "ref2_name", length = 120)
    private String ref2Name;

    @Column(name = "ref2_designation", length = 120)
    private String ref2Designation;

    @Column(name = "ref2_org", length = 150)
    private String ref2Org;

    @Column(name = "ref2_contact", length = 40)
    private String ref2Contact;

    // Step 7: Declaration & Signature
    @Column(name = "declaration_accepted")
    private Boolean declarationAccepted;

    @Column(name = "signature_url", columnDefinition = "TEXT")
    private String signatureUrl;

    @Column(name = "declaration_date", length = 30)
    private String declarationDate;

    // Scholarship & Secretariat Tracking
    @Column(name = "scholarship_applied", length = 80)
    private String scholarshipApplied;

    @Column(name = "scholarship_percentage", precision = 5, scale = 2)
    @Builder.Default
    private BigDecimal scholarshipPercentage = BigDecimal.ZERO;

    @Column(length = 30, nullable = false)
    @Builder.Default
    private String status = "SUBMITTED";

    @Column(name = "counselor_notes", columnDefinition = "TEXT")
    private String counselorNotes;

    @Column(name = "submitted_at", updatable = false)
    private ZonedDateTime submittedAt;

    @Column(name = "updated_at")
    private ZonedDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        submittedAt = ZonedDateTime.now();
        updatedAt = ZonedDateTime.now();
        if (status == null) status = "SUBMITTED";
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = ZonedDateTime.now();
    }
}
