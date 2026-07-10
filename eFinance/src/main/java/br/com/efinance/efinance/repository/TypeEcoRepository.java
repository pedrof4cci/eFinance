package br.com.efinance.efinance.repository;

import br.com.efinance.efinance.entity.TypeEconomia;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TypeEcoRepository extends JpaRepository<TypeEconomia, UUID> {
}
