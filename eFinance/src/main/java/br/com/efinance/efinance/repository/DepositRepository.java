package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.Deposit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface DepositRepository extends JpaRepository<Deposit, UUID> {
    boolean existsByTypeDeposit_Id(UUID id);
    List<Deposit> findByDateBetween(LocalDateTime startAt, LocalDateTime endAt);
}
