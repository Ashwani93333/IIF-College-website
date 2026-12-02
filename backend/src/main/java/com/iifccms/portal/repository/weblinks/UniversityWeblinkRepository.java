package com.iifccms.portal.repository.weblinks;

import com.iifccms.portal.entity.weblinks.UniversityWeblink;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UniversityWeblinkRepository extends JpaRepository<UniversityWeblink, Long> {
    List<UniversityWeblink> findByActiveTrueOrderByDisplayOrderAsc();
    List<UniversityWeblink> findAllByOrderByDisplayOrderAsc();
}
