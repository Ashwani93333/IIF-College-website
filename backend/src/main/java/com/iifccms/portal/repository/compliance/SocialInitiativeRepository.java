package com.iifccms.portal.repository.compliance;

import com.iifccms.portal.entity.compliance.SocialInitiative;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SocialInitiativeRepository extends JpaRepository<SocialInitiative, Long> {
    List<SocialInitiative> findByActiveTrueOrderByDisplayOrderAsc();
    List<SocialInitiative> findAllByOrderByDisplayOrderAsc();
}
