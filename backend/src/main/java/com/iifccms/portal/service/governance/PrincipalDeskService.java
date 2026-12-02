package com.iifccms.portal.service.governance;

import com.iifccms.portal.entity.governance.PrincipalDesk;
import com.iifccms.portal.repository.governance.PrincipalDeskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PrincipalDeskService {

    private final PrincipalDeskRepository repository;

    @Transactional(readOnly = true)
    public List<PrincipalDesk> getAll() {
        return repository.findAll();
    }

    @Transactional(readOnly = true)
    public List<PrincipalDesk> getActive() {
        return repository.findByActiveTrueOrderByUpdatedAtDesc();
    }

    public PrincipalDesk create(PrincipalDesk entry) {
        return repository.save(entry);
    }

    public PrincipalDesk update(Long id, PrincipalDesk updated) {
        PrincipalDesk existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("PrincipalDesk entry not found: " + id));
        existing.setBadgeText(updated.getBadgeText());
        existing.setHeadline(updated.getHeadline());
        existing.setPhotoUrl(updated.getPhotoUrl());
        existing.setQuote(updated.getQuote());
        existing.setBodyContent(updated.getBodyContent());
        if (updated.getActive() != null) {
            existing.setActive(updated.getActive());
        }
        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
