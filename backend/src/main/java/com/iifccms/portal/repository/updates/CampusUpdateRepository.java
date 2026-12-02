package com.iifccms.portal.repository.updates;

import com.iifccms.portal.entity.updates.CampusUpdateItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CampusUpdateRepository extends JpaRepository<CampusUpdateItem, Long> {
    List<CampusUpdateItem> findByUpdateTypeAndActiveTrueOrderByDisplayOrderAsc(String updateType);
    List<CampusUpdateItem> findByUpdateTypeOrderByDisplayOrderAsc(String updateType);
    List<CampusUpdateItem> findAllByOrderByDisplayOrderAsc();
}
