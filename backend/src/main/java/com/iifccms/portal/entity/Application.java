package com.iifccms.portal.entity;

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
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @Column(name = "full_name", length = 120, nullable = false)
    private String fullName;

    @Column(length = 20, nullable = false)
    private String gender;

    @Column(name = "date_of_birth", nullable = false)
    private LocalDate dateOfBirth;

    @Column(length = 30, nullable = false)
    private String category;

    @Column(length = 120, nullable = false)
    private String email;

    @Column(name = "phone_number", length = 15, nullable = false)
    private String phoneNumber;

    @Column(name = "parent_name", length = 120, nullable = false)
    private String parentName;

    @Column(name = "parent_phone", length = 15, nullable = false)
    private String parentPhone;

    @Column(name = "address_line", columnDefinition = "TEXT", nullable = false)
    private String addressLine;

    @Column(length = 80, nullable = false)
    private String city;

    @Column(length = 80, nullable = false)
    private String state;

    @Column(length = 10, nullable = false)
    private String pincode;

    @Column(name = "tenth_percentage", precision = 5, scale = 2, nullable = false)
    private BigDecimal tenthPercentage;

    @Column(name = "twelfth_board", length = 100, nullable = false)
    private String twelfthBoard;

    @Column(name = "twelfth_percentage", precision = 5, scale = 2, nullable = false)
    private BigDecimal twelfthPercentage;

    @Column(name = "twelfth_stream", length = 50, nullable = false)
    private String twelfthStream;

    @Column(name = "scholarship_applied", length = 50)
    private String scholarshipApplied;

    @Column(name = "scholarship_percentage", precision = 5, scale = 2)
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
