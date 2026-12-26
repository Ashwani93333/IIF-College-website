package com.iifccms.portal.entity.media;

import jakarta.persistence.*;
import lombok.*;
import java.time.ZonedDateTime;

/**
 * Single source of truth for both the Campus Highlights matrix and the public
 * Photo Gallery. Every photo is uploaded against a category and is rendered in
 * both public sections, so no separate highlight/gallery APIs are required.
 */
@Entity
@Table(name = "media_gallery")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MediaGallery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 150, nullable = false)
    private String title;

    @Column(length = 100, nullable = false)
    private String category;

    @Column(length = 100)
    private String badge;

    @Column(name = "image_url", length = 500, nullable = false)
    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String caption;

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
        if (badge == null || badge.isBlank()) badge = category;
    }
}
