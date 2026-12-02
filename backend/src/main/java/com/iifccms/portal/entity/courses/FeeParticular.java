package com.iifccms.portal.entity.courses;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.ZonedDateTime;

@Entity
@Table(name = "fee_particulars")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeeParticular {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "item_no", nullable = false)
    private Integer itemNo;

    @Column(name = "particular_name", length = 200, nullable = false)
    private String particularName;

    @Column(precision = 10, scale = 2, nullable = false)
    private BigDecimal amount;

    @Column(name = "category_label", length = 120, nullable = false)
    private String categoryLabel; // e.g., 'Non-Refundable', 'Refundable', 'One Time'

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
