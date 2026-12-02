package com.iifccms.portal.repository.courses;

import com.iifccms.portal.entity.courses.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    Optional<Course> findByCourseCode(String courseCode);
    Optional<Course> findByCourseCodeIgnoreCase(String courseCode);
    List<Course> findAllByOrderByDisplayOrderAsc();
    List<Course> findByAdmissionsOpenTrueOrderByDisplayOrderAsc();
}
