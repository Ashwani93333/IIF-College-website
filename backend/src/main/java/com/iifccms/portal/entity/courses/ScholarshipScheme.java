package com.iifccms.portal.entity.courses;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.ZonedDateTime;

@Entity
@Table(name = "scholarship_schemes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ScholarshipScheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "scheme_name", length = 200, nullable = false)
    private String schemeName;

    @Column(length = 100)
    private String category;

    @Column(precision = 5, scale = 2, nullable = false)
    private BigDecimal percentage;

    @Column(name = "max_benefit", precision = 10, scale = 2)
    private BigDecimal maxBenefit;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String eligibility;

    @Column(name = "required_docs", columnDefinition = "TEXT")
    private String requiredDocs;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "display_order", nullable = false)
    @Builder.Default
    private Integer displayOrder = 0;

    @Column(name = "is_active", nullable = false)
    @Builder.Default
    private Boolean active = true;

    @Column(name = "created_at", updatable = false)
    private ZonedDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = ZonedDateTime.now();
        if (displayOrder == null) displayOrder = 0;
        if (active == null) active = true;
    }
}
