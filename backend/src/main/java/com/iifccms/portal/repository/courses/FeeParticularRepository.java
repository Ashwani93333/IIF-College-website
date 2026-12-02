package com.iifccms.portal.repository.courses;

import com.iifccms.portal.entity.courses.FeeParticular;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeeParticularRepository extends JpaRepository<FeeParticular, Long> {
    List<FeeParticular> findByActiveTrueOrderByDisplayOrderAsc();
    List<FeeParticular> findAllByOrderByDisplayOrderAsc();
}
