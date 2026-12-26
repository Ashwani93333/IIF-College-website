package com.iifccms.portal.repository.updates;

import com.iifccms.portal.entity.updates.Notice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NoticeRepository extends JpaRepository<Notice, Long> {
    Optional<Notice> findBySlug(String slug);

    List<Notice> findByActiveTrueOrderByPinnedDescPublishDateDesc();

    List<Notice> findByActiveTrueAndPinnedTrueOrderByPublishDateDesc();

    List<Notice> findByActiveTrueAndCategoryNameOrderByPinnedDescPublishDateDesc(String categoryName);

    List<Notice> findByCategoryNameOrderByPinnedDescPublishDateDesc(String categoryName);

    List<Notice> findAllByOrderByPinnedDescPublishDateDesc();

    Page<Notice> findByActiveTrueAndCategoryName(String categoryName, Pageable pageable);

    Page<Notice> findByActiveTrue(Pageable pageable);
}
