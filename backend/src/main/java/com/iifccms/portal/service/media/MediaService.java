package com.iifccms.portal.service.media;

import com.iifccms.portal.entity.media.HeroSlide;
import com.iifccms.portal.entity.media.MediaGallery;
import com.iifccms.portal.entity.media.Testimonial;
import com.iifccms.portal.repository.media.HeroSlideRepository;
import com.iifccms.portal.repository.media.MediaGalleryRepository;
import com.iifccms.portal.repository.media.TestimonialRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional
public class MediaService {

    /**
     * Shared category taxonomy for the Campus Highlights matrix and the public
     * Photo Gallery. Admin uploads pick from this list (custom categories are
     * also preserved when already present in the database).
     */
    public static final List<String> DEFAULT_GALLERY_CATEGORIES = List.of(
            "Students Activity",
            "Seminars",
            "Infrastructure",
            "Library",
            "Foreign Dignitary",
            "Official Dignitary",
            "MoU Signing"
    );

    private final MediaGalleryRepository galleryRepository;
    private final HeroSlideRepository heroSlideRepository;
    private final TestimonialRepository testimonialRepository;

    @Transactional(readOnly = true)
    public List<MediaGallery> getPublicGalleryPhotos(String category) {
        if (category != null && !category.isBlank()) {
            return galleryRepository.findPublicGalleryByCategory(category.trim());
        }
        return galleryRepository.findPublicGallery();
    }

    @Transactional(readOnly = true)
    public List<MediaGallery> getAllGalleryPhotos(String category) {
        if (category != null && !category.isBlank()) {
            return galleryRepository.findAllGalleryByCategory(category.trim());
        }
        return galleryRepository.findAllGallery();
    }

    @Transactional(readOnly = true)
    public List<String> getGalleryCategories(boolean publicOnly) {
        Set<String> categories = new LinkedHashSet<>(DEFAULT_GALLERY_CATEGORIES);
        categories.addAll(publicOnly
                ? galleryRepository.findDistinctPublicCategories()
                : galleryRepository.findDistinctCategories());
        return new ArrayList<>(categories);
    }

    public MediaGallery createGalleryItem(MediaGallery item) {
        if (item.getBadge() == null || item.getBadge().isBlank()) {
            item.setBadge(item.getCategory());
        }
        if (item.getDisplayOrder() == null) item.setDisplayOrder(0);
        if (item.getActive() == null) item.setActive(true);
        return galleryRepository.save(item);
    }

    public MediaGallery updateGalleryItem(Long id, MediaGallery updated) {
        MediaGallery existing = galleryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Gallery item not found: " + id));
        existing.setTitle(updated.getTitle());
        existing.setCategory(updated.getCategory());
        existing.setBadge(
                updated.getBadge() != null && !updated.getBadge().isBlank()
                        ? updated.getBadge()
                        : updated.getCategory()
        );
        existing.setImageUrl(updated.getImageUrl());
        existing.setCaption(updated.getCaption());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return galleryRepository.save(existing);
    }

    public void deleteGalleryItem(Long id) {
        galleryRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<HeroSlide> getActiveHeroSlides() {
        return heroSlideRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public HeroSlide createHeroSlide(HeroSlide slide) {
        return heroSlideRepository.save(slide);
    }

    public HeroSlide updateHeroSlide(Long id, HeroSlide updated) {
        HeroSlide existing = heroSlideRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Slide not found: " + id));
        existing.setTag(updated.getTag());
        existing.setTitle(updated.getTitle());
        existing.setDescription(updated.getDescription());
        existing.setCaption(updated.getCaption());
        existing.setBgImageUrl(updated.getBgImageUrl());
        existing.setDisplayOrder(updated.getDisplayOrder());
        existing.setActive(updated.getActive());
        return heroSlideRepository.save(existing);
    }

    public void deleteHeroSlide(Long id) {
        heroSlideRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<Testimonial> getActiveTestimonials() {
        return testimonialRepository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<Testimonial> getAllTestimonials() {
        return testimonialRepository.findAllByOrderByDisplayOrderAscIdAsc();
    }

    public Testimonial createTestimonial(Testimonial testimonial) {
        return testimonialRepository.save(testimonial);
    }

    public Testimonial updateTestimonial(Long id, Testimonial updated) {
        Testimonial existing = testimonialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Testimonial not found: " + id));
        existing.setStudentName(updated.getStudentName());
        existing.setRoleOrCategory(updated.getRoleOrCategory());
        existing.setProgram(updated.getProgram());
        existing.setCompanyOrDesignation(updated.getCompanyOrDesignation());
        existing.setBatch(updated.getBatch());
        if (updated.getRating() != null) existing.setRating(updated.getRating());
        existing.setVideoUrl(updated.getVideoUrl());
        existing.setQuoteText(updated.getQuoteText());
        existing.setPhotoUrl(updated.getPhotoUrl());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return testimonialRepository.save(existing);
    }

    public void deleteTestimonial(Long id) {
        testimonialRepository.deleteById(id);
    }
}
