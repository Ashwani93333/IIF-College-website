package com.iifccms.portal.repository.facilities;

import com.iifccms.portal.entity.facilities.FacilityItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FacilityItemRepository extends JpaRepository<FacilityItem, Long> {
    List<FacilityItem> findBySectionTypeAndActiveTrueOrderByDisplayOrderAsc(String sectionType);
    List<FacilityItem> findBySectionTypeOrderByDisplayOrderAsc(String sectionType);
    List<FacilityItem> findAllByOrderByDisplayOrderAsc();
}
