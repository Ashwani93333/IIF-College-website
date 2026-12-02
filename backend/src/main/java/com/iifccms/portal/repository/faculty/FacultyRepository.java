package com.iifccms.portal.repository.faculty;

import com.iifccms.portal.entity.faculty.Faculty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FacultyRepository extends JpaRepository<Faculty, Long> {
    List<Faculty> findByActiveTrueOrderByDisplayPriorityAsc();
    List<Faculty> findByDepartmentIdAndActiveTrueOrderByDisplayPriorityAsc(Integer departmentId);
}
