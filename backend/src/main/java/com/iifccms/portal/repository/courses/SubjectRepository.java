package com.iifccms.portal.repository.courses;

import com.iifccms.portal.entity.courses.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    List<Subject> findByCourseIdOrderBySemesterNumberAsc(Long courseId);
}
