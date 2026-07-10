package br.com.efinance.efinance.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@AllArgsConstructor
public class EconomiasResponse {
    private UUID id;
    private UUID idTypeEco;
    private BigDecimal amount;
    private LocalDateTime date;
}
