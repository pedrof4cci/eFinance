package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.CreditExpense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface CreditExpenseRepository extends JpaRepository<CreditExpense, UUID> {
    boolean existsByTypeExpense_Id(UUID id);
}
