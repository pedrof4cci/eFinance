package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.DebitExpense;
import br.com.efinance.efinance.entity.Economias;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface EconomiaRepository extends JpaRepository<Economias, UUID> {
    boolean existsByTypeEconomia_Id(UUID id);
    List<Economias> findByDateBetween (LocalDateTime startAt, LocalDateTime endAt);
}
