package com.iifccms.portal.entity.media;

import jakarta.persistence.*;
import lombok.*;
import java.time.ZonedDateTime;

@Entity
@Table(name = "testimonials")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Testimonial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_name", length = 120, nullable = false)
    private String studentName;

    @Column(name = "role_or_category", length = 100, nullable = false)
    private String roleOrCategory; // 'Student', 'Alumni', 'Dignitary', 'Employer'

    @Column(length = 100)
    private String program;

    @Column(name = "company_or_designation", length = 200)
    private String companyOrDesignation;

    @Column(length = 100)
    private String batch;

    @Column
    private Integer rating = 5;

    @Column(name = "video_url", length = 500)
    private String videoUrl;

    @Column(name = "quote_text", columnDefinition = "TEXT", nullable = false)
    private String quoteText;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean active = true;

    @Column(name = "created_at", updatable = false)
    private ZonedDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = ZonedDateTime.now();
        if (displayOrder == null) displayOrder = 0;
        if (active == null) active = true;
        if (rating == null) rating = 5;
    }
}
