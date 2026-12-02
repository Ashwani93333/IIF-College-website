package com.iifccms.portal.entity.updates;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "notice_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NoticeCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(length = 50, unique = true, nullable = false)
    private String name;
}
