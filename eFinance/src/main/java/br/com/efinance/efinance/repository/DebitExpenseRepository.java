package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.DebitExpense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface DebitExpenseRepository extends JpaRepository<DebitExpense, UUID> {
    boolean existsByTypeExpense_Id(UUID id);
    List<DebitExpense> findByDateBetween (LocalDateTime startAt, LocalDateTime endAt);
}
