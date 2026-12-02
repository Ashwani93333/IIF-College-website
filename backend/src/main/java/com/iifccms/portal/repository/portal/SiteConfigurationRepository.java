package com.iifccms.portal.repository.portal;

import com.iifccms.portal.entity.portal.SiteConfiguration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SiteConfigurationRepository extends JpaRepository<SiteConfiguration, String> {
}
