package br.com.efinance.efinance.dto.request;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
public class DepositRequest {
    private UUID typeDepositId;
    private String description;
    private BigDecimal amount;
    private LocalDateTime date;
}
