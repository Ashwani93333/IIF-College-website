package com.iifccms.portal.repository.updates;

import com.iifccms.portal.entity.updates.NoticeCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface NoticeCategoryRepository extends JpaRepository<NoticeCategory, Integer> {
    Optional<NoticeCategory> findByName(String name);
}
