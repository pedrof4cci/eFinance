package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.CreditExpense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface CreditExpenseRepository extends JpaRepository<CreditExpense, UUID> {
    boolean existsByTypeExpense_Id(UUID id);
    List<CreditExpense> findByDateBetween(LocalDateTime startAt, LocalDateTime endAt);
}
