package com.iifccms.portal.repository.media;

import com.iifccms.portal.entity.media.Testimonial;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {
    List<Testimonial> findByActiveTrueOrderByDisplayOrderAsc();

    List<Testimonial> findAllByOrderByDisplayOrderAscIdAsc();
}
