package com.iifccms.portal.repository.media;

import com.iifccms.portal.entity.media.MediaGallery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MediaGalleryRepository extends JpaRepository<MediaGallery, Long> {
    List<MediaGallery> findByCategoryOrderByCreatedAtDesc(String category);
    List<MediaGallery> findAllByOrderByCreatedAtDesc();
}
