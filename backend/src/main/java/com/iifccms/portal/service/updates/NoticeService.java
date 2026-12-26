package com.iifccms.portal.service.updates;

import com.iifccms.portal.entity.updates.Notice;
import com.iifccms.portal.entity.updates.NoticeCategory;
import com.iifccms.portal.repository.updates.NoticeCategoryRepository;
import com.iifccms.portal.repository.updates.NoticeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional
public class NoticeService {

    /**
     * The notice board on the public portal exposes exactly these three
     * categories. Older seed categories are normalised into one of them so the
     * admin panel and the public tabs always stay in sync.
     */
    public static final String CATEGORY_NOTICE = "Notice";
    public static final String CATEGORY_PRESS_RELEASE = "Press Release";
    public static final String CATEGORY_GOVERNMENT_SCHEMES = "Government Schemes";

    public static final List<String> CANONICAL_CATEGORY_NAMES = List.of(
            CATEGORY_NOTICE,
            CATEGORY_PRESS_RELEASE,
            CATEGORY_GOVERNMENT_SCHEMES
    );

    private final NoticeRepository noticeRepository;
    private final NoticeCategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<Notice> getAllActiveNotices() {
        return noticeRepository.findByActiveTrueOrderByPinnedDescPublishDateDesc();
    }

    @Transactional(readOnly = true)
    public List<Notice> getActiveNoticesByCategory(String category) {
        return noticeRepository.findByActiveTrueAndCategoryNameOrderByPinnedDescPublishDateDesc(
                normalizeCategoryName(category)
        );
    }

    @Transactional(readOnly = true)
    public List<Notice> getPinnedNotices() {
        return noticeRepository.findByActiveTrueAndPinnedTrueOrderByPublishDateDesc();
    }

    @Transactional(readOnly = true)
    public List<Notice> getAllAdminNotices() {
        return noticeRepository.findAllByOrderByPinnedDescPublishDateDesc();
    }

    @Transactional(readOnly = true)
    public List<Notice> getAdminNoticesByCategory(String category) {
        return noticeRepository.findByCategoryNameOrderByPinnedDescPublishDateDesc(
                normalizeCategoryName(category)
        );
    }

    public List<NoticeCategory> getNoticeCategories() {
        return CANONICAL_CATEGORY_NAMES.stream()
                .map(this::findOrCreateCategory)
                .toList();
    }

    @Transactional(readOnly = true)
    public Page<Notice> getNoticesByCategory(String category, int page, int size) {
        return noticeRepository.findByActiveTrueAndCategoryName(
                normalizeCategoryName(category),
                PageRequest.of(page, size)
        );
    }

    @Transactional(readOnly = true)
    public Notice getNoticeById(Long id) {
        return noticeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notice not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public Notice getNoticeBySlug(String slug) {
        return noticeRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Notice not found with slug: " + slug));
    }

    public Notice createNotice(Notice notice, Integer categoryId) {
        return createNotice(notice, categoryId, null);
    }

    public Notice createNotice(Notice notice, Integer categoryId, String categoryName) {
        if (categoryId == null && isBlank(categoryName) && notice.getCategory() != null) {
            categoryId = notice.getCategory().getId();
        }

        notice.setCategory(resolveCategory(categoryId, categoryName));

        if (isBlank(notice.getSlug())) {
            notice.setSlug(generateSlug(notice.getTitle()));
        }
        if (notice.getPinned() == null) {
            notice.setPinned(false);
        }
        if (notice.getActive() == null) {
            notice.setActive(true);
        }
        return noticeRepository.save(notice);
    }

    public Notice updateNotice(Long id, Notice updated, Integer categoryId) {
        return updateNotice(id, updated, categoryId, null);
    }

    public Notice updateNotice(Long id, Notice updated, Integer categoryId, String categoryName) {
        Notice existing = getNoticeById(id);
        existing.setTitle(updated.getTitle());
        existing.setContent(updated.getContent());
        existing.setAttachmentUrl(updated.getAttachmentUrl());
        existing.setPinned(updated.getPinned() != null ? updated.getPinned() : false);
        existing.setActive(updated.getActive() != null ? updated.getActive() : true);
        existing.setPublishDate(updated.getPublishDate());
        existing.setExpiryDate(updated.getExpiryDate());

        if (categoryId != null || !isBlank(categoryName)) {
            existing.setCategory(resolveCategory(categoryId, categoryName));
        }

        return noticeRepository.save(existing);
    }

    public void deleteNotice(Long id) {
        noticeRepository.deleteById(id);
    }

    /**
     * One-time, idempotent normalisation of the legacy notice categories.
     * Existing notices are moved into the three canonical categories and the
     * unused legacy category rows are removed.
     */
    public void synchronizeCanonicalCategories() {
        Map<String, NoticeCategory> canonical = new LinkedHashMap<>();
        for (String name : CANONICAL_CATEGORY_NAMES) {
            canonical.put(name, findOrCreateCategory(name));
        }

        List<NoticeCategory> obsolete = new ArrayList<>();
        for (NoticeCategory category : categoryRepository.findAll()) {
            String canonicalName = normalizeCategoryName(category.getName());
            NoticeCategory target = canonical.get(canonicalName);
            if (target == null) {
                target = findOrCreateCategory(canonicalName);
                canonical.put(canonicalName, target);
            }

            if (!category.getName().equals(canonicalName)) {
                List<Notice> affected = noticeRepository
                        .findByCategoryNameOrderByPinnedDescPublishDateDesc(category.getName());
                NoticeCategory targetCategory = target;
                affected.forEach(notice -> notice.setCategory(targetCategory));
                noticeRepository.saveAll(affected);
                obsolete.add(category);
            }
        }

        if (!obsolete.isEmpty()) {
            noticeRepository.flush();
            categoryRepository.deleteAll(obsolete);
        }
    }

    private NoticeCategory resolveCategory(Integer categoryId, String categoryName) {
        if (categoryId != null) {
            return categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));
        }
        return findOrCreateCategory(normalizeCategoryName(categoryName));
    }

    private NoticeCategory findOrCreateCategory(String name) {
        String canonicalName = normalizeCategoryName(name);
        return categoryRepository.findByName(canonicalName)
                .orElseGet(() -> categoryRepository.save(
                        NoticeCategory.builder().name(canonicalName).build()
                ));
    }

    /**
     * Maps legacy or free-form category labels onto one of the three supported
     * notice categories.
     */
    public static String normalizeCategoryName(String category) {
        if (isBlank(category)) {
            return CATEGORY_NOTICE;
        }

        String value = category.trim().toLowerCase();
        if (value.contains("press")) {
            return CATEGORY_PRESS_RELEASE;
        }
        if (value.contains("government") || value.contains("scheme") || value.contains("yojana")) {
            return CATEGORY_GOVERNMENT_SCHEMES;
        }
        return CATEGORY_NOTICE;
    }

    private static boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String generateSlug(String title) {
        String base = title == null ? "notice" : title;
        return base.toLowerCase()
                .replaceAll("[^a-z0-9\\s]", "")
                .replaceAll("\\s+", "-") + "-" + System.currentTimeMillis();
    }
}
