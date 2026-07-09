package br.com.efinance.efinance.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

// mapeia a classe como uma tabela
@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "deposit")
public class Deposit {

    // mostramos qual é a PK
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // mostramos o join
    @ManyToOne
    @JoinColumn(name = "id_type_dep")
    private TypeDeposit typeDeposit;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private BigDecimal amount;

    @Column(nullable = false)
    private LocalDateTime date;
}
