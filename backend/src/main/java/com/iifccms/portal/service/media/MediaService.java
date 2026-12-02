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

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MediaService {

    private final MediaGalleryRepository galleryRepository;
    private final HeroSlideRepository heroSlideRepository;
    private final TestimonialRepository testimonialRepository;

    @Transactional(readOnly = true)
    public List<MediaGallery> getGalleryPhotos(String category) {
        if (category != null && !category.isBlank()) {
            return galleryRepository.findByCategoryOrderByCreatedAtDesc(category);
        }
        return galleryRepository.findAllByOrderByCreatedAtDesc();
    }

    public MediaGallery createGalleryItem(MediaGallery item) {
        return galleryRepository.save(item);
    }

    public MediaGallery updateGalleryItem(Long id, MediaGallery updated) {
        MediaGallery existing = galleryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Gallery item not found: " + id));
        existing.setTitle(updated.getTitle());
        existing.setCategory(updated.getCategory());
        existing.setImageUrl(updated.getImageUrl());
        existing.setCaption(updated.getCaption());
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
