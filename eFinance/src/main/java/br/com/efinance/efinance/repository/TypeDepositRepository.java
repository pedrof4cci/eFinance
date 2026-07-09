package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.TypeDeposit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TypeDepositRepository extends JpaRepository<TypeDeposit, UUID> {}
