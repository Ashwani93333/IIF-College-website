package com.iifccms.portal.entity.faculty;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "faculty")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Faculty {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    @Column(name = "full_name", length = 120, nullable = false)
    private String fullName;

    @Column(length = 100, nullable = false)
    private String designation;

    @Column(length = 255, nullable = false)
    private String qualifications;

    @Column(length = 255)
    private String specialization;

    @Column(length = 120)
    private String experience;

    @Column(length = 40)
    private String phone;

    @Column(length = 120)
    private String email;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "display_priority", nullable = false)
    private Integer displayPriority = 0;

    @Column(name = "is_active", nullable = false)
    private Boolean active = true;
}
