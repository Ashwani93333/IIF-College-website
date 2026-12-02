package com.iifccms.portal.entity.compliance;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.ZonedDateTime;

@Entity
@Table(name = "regulatory_documents")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegulatoryDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "doc_type", length = 40, nullable = false)
    private String docType; // 'APPROVAL_AFFILIATION' | 'PUBLIC_DISCLOSURE'

    @Column(length = 255, nullable = false)
    private String title;

    @Column(length = 120)
    private String category; // e.g., 'University Affiliation', 'UGC Recognition', 'Safety Certificate'

    @Column(name = "ref_code", length = 100)
    private String refCode;

    @Column(name = "issue_date")
    private LocalDate issueDate;

    @Column(name = "file_url", length = 500)
    private String fileUrl;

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
