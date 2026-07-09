package br.com.efinance.efinance.dto.response;

import br.com.efinance.efinance.entity.TypeExpense;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.UUID;

@Data
@AllArgsConstructor
public class DebitEResponse {
    private UUID id;
    private UUID typeExpenseId;
    private String description;
    private BigDecimal amount;
    private LocalDateTime date;
}
