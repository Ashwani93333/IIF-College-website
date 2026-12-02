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

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class NoticeService {

    private final NoticeRepository noticeRepository;
    private final NoticeCategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<Notice> getAllActiveNotices() {
        return noticeRepository.findByActiveTrueOrderByPinnedDescPublishDateDesc();
    }

    @Transactional(readOnly = true)
    public List<Notice> getPinnedNotices() {
        return noticeRepository.findByActiveTrueAndPinnedTrueOrderByPublishDateDesc();
    }

    @Transactional(readOnly = true)
    public List<Notice> getAllAdminNotices() {
        return noticeRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Page<Notice> getNoticesByCategory(String category, int page, int size) {
        return noticeRepository.findByActiveTrueAndCategoryName(category, PageRequest.of(page, size));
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
        if (categoryId != null) {
            NoticeCategory cat = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));
            notice.setCategory(cat);
        }
        if (notice.getSlug() == null || notice.getSlug().isBlank()) {
            notice.setSlug(generateSlug(notice.getTitle()));
        }
        return noticeRepository.save(notice);
    }

    public Notice updateNotice(Long id, Notice updated, Integer categoryId) {
        Notice existing = getNoticeById(id);
        existing.setTitle(updated.getTitle());
        existing.setContent(updated.getContent());
        existing.setAttachmentUrl(updated.getAttachmentUrl());
        existing.setPinned(updated.getPinned());
        existing.setActive(updated.getActive());
        existing.setPublishDate(updated.getPublishDate());
        existing.setExpiryDate(updated.getExpiryDate());

        if (categoryId != null) {
            NoticeCategory cat = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new RuntimeException("Category not found: " + categoryId));
            existing.setCategory(cat);
        }

        return noticeRepository.save(existing);
    }

    public void deleteNotice(Long id) {
        noticeRepository.deleteById(id);
    }

    private String generateSlug(String title) {
        return title.toLowerCase()
                .replaceAll("[^a-z0-9\\s]", "")
                .replaceAll("\\s+", "-") + "-" + System.currentTimeMillis();
    }
}
