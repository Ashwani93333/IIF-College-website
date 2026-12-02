package com.iifccms.portal.service.weblinks;

import com.iifccms.portal.entity.weblinks.UniversityWeblink;
import com.iifccms.portal.repository.weblinks.UniversityWeblinkRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class UniversityWeblinkService {

    private final UniversityWeblinkRepository repository;

    @Transactional(readOnly = true)
    public List<UniversityWeblink> getAll() {
        return repository.findAllByOrderByDisplayOrderAsc();
    }

    @Transactional(readOnly = true)
    public List<UniversityWeblink> getActive() {
        return repository.findByActiveTrueOrderByDisplayOrderAsc();
    }

    public UniversityWeblink create(UniversityWeblink link) {
        return repository.save(link);
    }

    public UniversityWeblink update(Long id, UniversityWeblink updated) {
        UniversityWeblink existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("University weblink not found: " + id));
        existing.setTitle(updated.getTitle());
        existing.setUrl(updated.getUrl());
        existing.setBadge(updated.getBadge());
        existing.setDescription(updated.getDescription());
        if (updated.getDisplayOrder() != null) existing.setDisplayOrder(updated.getDisplayOrder());
        if (updated.getActive() != null) existing.setActive(updated.getActive());
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
