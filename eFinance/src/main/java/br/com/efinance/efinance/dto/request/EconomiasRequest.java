package br.com.efinance.efinance.dto.request;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
public class EconomiasRequest {
    private UUID idTypeEco;
    private BigDecimal amount;
    private LocalDateTime date;
}
