package com.iifccms.portal.entity.updates;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.ZonedDateTime;

@Entity
@Table(name = "campus_update_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CampusUpdateItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "update_type", length = 40, nullable = false)
    private String updateType; // 'CONFERENCE' | 'STUDENT_ACTIVITY' | 'MEDIA_COVERAGE'

    @Column(length = 255, nullable = false)
    private String title;

    @Column(length = 100)
    private String category;

    @Column(length = 255)
    private String subtitle;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "event_date")
    private LocalDate eventDate;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "highlights_json", columnDefinition = "TEXT")
    private String highlightsJson;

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
