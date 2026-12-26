package com.iifccms.portal.config;

import com.iifccms.portal.service.updates.NoticeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Ensures the notice board always exposes only the three supported categories:
 * Notice, Press Release and Government Schemes.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class NoticeCategoryInitializer implements CommandLineRunner {

    private final NoticeService noticeService;

    @Override
    public void run(String... args) {
        noticeService.synchronizeCanonicalCategories();
        log.info("Notice categories synchronised: {}", NoticeService.CANONICAL_CATEGORY_NAMES);
    }
}
