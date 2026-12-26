package com.iifccms.portal.entity.courses;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.ZonedDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_code", length = 20, unique = true, nullable = false)
    private String courseCode;

    @Column(length = 150, nullable = false)
    private String title;

    @Column(name = "short_description", columnDefinition = "TEXT")
    private String shortDescription;

    @Column(name = "full_description", columnDefinition = "TEXT", nullable = false)
    private String fullDescription;

    @Column(name = "duration_years", nullable = false)
    private Integer durationYears = 3;

    @Column(name = "total_semesters", nullable = false)
    private Integer totalSemesters = 6;

    @Column(name = "eligibility_criteria", columnDefinition = "TEXT", nullable = false)
    private String eligibilityCriteria;

    @Column(name = "seat_intake", nullable = false)
    private Integer seatIntake = 120;

    @Column(name = "annual_tuition_fee", precision = 10, scale = 2, nullable = false)
    private BigDecimal annualTuitionFee;

    @Column(name = "other_charges", precision = 10, scale = 2)
    private BigDecimal otherCharges = BigDecimal.ZERO;

    @Column(name = "syllabus_pdf_url", length = 500)
    private String syllabusPdfUrl;

    @Column(length = 60)
    private String dept;

    @Column(name = "college_code", length = 40)
    private String collegeCode;

    @Column(name = "per_semester_fee", precision = 10, scale = 2)
    private BigDecimal perSemesterFee;

    @Column(name = "tour_fee", precision = 10, scale = 2)
    @Builder.Default
    private BigDecimal tourFee = BigDecimal.ZERO;

    @Column(name = "tour_note", length = 255)
    private String tourNote;

    @Column(length = 255)
    private String tagline;

    @Column(name = "postcard_image_url", length = 500)
    private String postcardImageUrl;

    @Column(name = "career_scope_json", columnDefinition = "TEXT")
    private String careerScopeJson;

    @Column(name = "highlights_json", columnDefinition = "TEXT")
    private String highlightsJson;

    @Column(name = "is_admissions_open", nullable = false)
    private Boolean admissionsOpen = true;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder = 0;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Subject> subjects = new ArrayList<>();

    @Column(name = "created_at", updatable = false)
    private ZonedDateTime createdAt;

    @Column(name = "updated_at")
    private ZonedDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = ZonedDateTime.now();
        updatedAt = ZonedDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = ZonedDateTime.now();
    }
}
