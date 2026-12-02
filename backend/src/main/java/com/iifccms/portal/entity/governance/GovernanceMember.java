package com.iifccms.portal.entity.governance;

import jakarta.persistence.*;
import lombok.*;
import java.time.ZonedDateTime;

@Entity
@Table(name = "governance_members")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GovernanceMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "committee_type", length = 50, nullable = false)
    private String committeeType; // 'board-of-governors', 'managing-committee', 'advisory-council'

    @Column(name = "full_name", length = 150, nullable = false)
    private String fullName;

    @Column(name = "role_badge", length = 100, nullable = false)
    private String roleBadge;

    @Column(length = 255)
    private String subtitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "display_order", nullable = false)
    private Integer displayOrder = 0;

    @Column(name = "is_lead", nullable = false)
    private Boolean lead = false;

    @Column(name = "is_active", nullable = false)
    private Boolean active = true;

    @Column(name = "created_at", updatable = false)
    private ZonedDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = ZonedDateTime.now();
        if (displayOrder == null) displayOrder = 0;
        if (lead == null) lead = false;
        if (active == null) active = true;
    }
}
