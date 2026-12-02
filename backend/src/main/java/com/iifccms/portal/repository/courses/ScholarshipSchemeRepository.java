package com.iifccms.portal.repository.courses;

import com.iifccms.portal.entity.courses.ScholarshipScheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScholarshipSchemeRepository extends JpaRepository<ScholarshipScheme, Long> {
    List<ScholarshipScheme> findByActiveTrueOrderByDisplayOrderAsc();
    List<ScholarshipScheme> findAllByOrderByDisplayOrderAsc();
}
