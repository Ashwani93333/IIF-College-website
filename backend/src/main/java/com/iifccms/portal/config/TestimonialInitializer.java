package com.iifccms.portal.config;

import com.iifccms.portal.entity.media.Testimonial;
import com.iifccms.portal.repository.media.TestimonialRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Seeds the original IIFCCMS student &amp; alumni testimonials on a fresh
 * database so the landing page "Testimonials &amp; Student Voices" section is
 * fully admin-managed instead of relying on hardcoded UI data.
 *
 * <p>Seeding only happens when the table is empty. Once records exist the
 * initializer is a no-op, so administrators can freely edit, unpublish or
 * delete any testimonial without it being recreated on the next restart.</p>
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class TestimonialInitializer implements CommandLineRunner {

    private final TestimonialRepository testimonialRepository;

    @Override
    public void run(String... args) {
        if (testimonialRepository.count() > 0) {
            return;
        }

        List<Testimonial> seed = List.of(
                testimonial("Yashi", "Student", "B.Com", "B.Com Honors Scholar",
                        "The personalized mentorship, smart finance labs, and dedicated faculty have exceeded all my academic expectations.", 0),
                testimonial("Hemant Katyal", "Alumni", null, "Founder Dhangaurd, Dubai",
                        "IIFCCMS provides an exceptional learning ecosystem that instills corporate leadership and global financial acumen.", 1),
                testimonial("D. Sankaran", "Dignitary", null, "Head HR – Grindwell Norton (Saint-Gobain)",
                        "We deeply appreciate the high caliber, disciplined professional conduct, and analytical rigor of IIFCCMS scholars.", 2),
                testimonial("Reshmi Menon", "Employer", null, "Early Talent Lead – Palo Alto",
                        "Students are trained in the latest accounting and management methodologies, making them immediate industry contributors.", 3),
                testimonial("Nitin Sharma", "Alumni", null, "Sr. Director & Solutions Architect, USA",
                        "I attribute much of my international career trajectory to the sound fundamentals and research-oriented pedagogy here.", 4),
                testimonial("Padmashri Late Dr. Pritam Singh", "Dignitary", null, "Former Dean of IIM Bangalore",
                        "An esteemed institution that sculpts future financial leaders, ethical managers, and visionary corporate contributors.", 5),
                testimonial("Shipra Pandit", "Employer", null, "Director - HR at JUSPAY",
                        "Recruiting from IIFCCMS has always been rewarding due to their solid domain knowledge, integrity, and disciplined conduct.", 6)
        );

        testimonialRepository.saveAll(seed);
        log.info("Seeded {} testimonials into the public Testimonials section.", seed.size());
    }

    private Testimonial testimonial(String studentName, String roleOrCategory, String program,
                                    String companyOrDesignation, String quoteText, int displayOrder) {
        return Testimonial.builder()
                .studentName(studentName)
                .roleOrCategory(roleOrCategory)
                .program(program)
                .companyOrDesignation(companyOrDesignation)
                .quoteText(quoteText)
                .displayOrder(displayOrder)
                .active(true)
                .build();
    }
}
