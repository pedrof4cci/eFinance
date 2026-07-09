package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.TypeExpense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TypeExpenseRepository extends JpaRepository<TypeExpense, UUID> {
}
