package com.iifccms.portal.service.portal;

import com.iifccms.portal.entity.portal.SiteConfiguration;
import com.iifccms.portal.repository.portal.SiteConfigurationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class SiteConfigurationService {

    private final SiteConfigurationRepository configRepository;

    @Transactional(readOnly = true)
    public Map<String, String> getPublicConfigurations() {
        return configRepository.findAll().stream()
                .collect(Collectors.toMap(SiteConfiguration::getConfigKey, SiteConfiguration::getConfigValue));
    }

    @Transactional(readOnly = true)
    public List<SiteConfiguration> getAllConfigurations() {
        return configRepository.findAll();
    }

    public SiteConfiguration saveConfiguration(String key, String value, String description) {
        SiteConfiguration config = configRepository.findById(key)
                .orElse(SiteConfiguration.builder().configKey(key).build());
        config.setConfigValue(value);
        if (description != null) config.setDescription(description);
        return configRepository.save(config);
    }
}
