package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.Deposit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DepositRepository extends JpaRepository<Deposit, UUID> {
    boolean existsByTypeDeposit_Id(UUID id);
}
