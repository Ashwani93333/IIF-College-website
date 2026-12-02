package com.iifccms.portal.entity.courses;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "subjects")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    @JsonIgnore
    private Course course;

    @Column(name = "semester_number", nullable = false)
    private Integer semesterNumber;

    @Column(name = "subject_code", length = 30, nullable = false)
    private String subjectCode;

    @Column(name = "subject_name", length = 150, nullable = false)
    private String subjectName;

    @Column(nullable = false)
    private Integer credits = 4;

    @Column(name = "paper_type", length = 50)
    private String paperType = "Theory";
}
