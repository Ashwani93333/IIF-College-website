package com.iifccms.portal.repository.media;

import com.iifccms.portal.entity.media.MediaGallery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MediaGalleryRepository extends JpaRepository<MediaGallery, Long> {

    @Query("""
            select g from MediaGallery g
            where (g.active = true or g.active is null)
            order by coalesce(g.displayOrder, 0) asc, g.createdAt desc
            """)
    List<MediaGallery> findPublicGallery();

    @Query("""
            select g from MediaGallery g
            where (g.active = true or g.active is null)
              and lower(g.category) = lower(:category)
            order by coalesce(g.displayOrder, 0) asc, g.createdAt desc
            """)
    List<MediaGallery> findPublicGalleryByCategory(@Param("category") String category);

    @Query("""
            select g from MediaGallery g
            order by coalesce(g.displayOrder, 0) asc, g.createdAt desc
            """)
    List<MediaGallery> findAllGallery();

    @Query("""
            select g from MediaGallery g
            where lower(g.category) = lower(:category)
            order by coalesce(g.displayOrder, 0) asc, g.createdAt desc
            """)
    List<MediaGallery> findAllGalleryByCategory(@Param("category") String category);

    @Query("""
            select distinct g.category from MediaGallery g
            where g.category is not null and g.category <> ''
            order by g.category asc
            """)
    List<String> findDistinctCategories();

    @Query("""
            select distinct g.category from MediaGallery g
            where g.category is not null and g.category <> ''
              and (g.active = true or g.active is null)
            order by g.category asc
            """)
    List<String> findDistinctPublicCategories();
}
