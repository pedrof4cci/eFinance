package br.com.efinance.efinance.dto.response;

import br.com.efinance.efinance.entity.TypeDeposit;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DepositResponse {
    private UUID id;
    private UUID typeDepositId;
    private String description;
    private BigDecimal amount;
    private LocalDateTime date;
}
