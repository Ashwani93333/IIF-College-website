package com.iifccms.portal.repository.governance;

import com.iifccms.portal.entity.governance.PrincipalDesk;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PrincipalDeskRepository extends JpaRepository<PrincipalDesk, Long> {
    List<PrincipalDesk> findByActiveTrueOrderByUpdatedAtDesc();
}
