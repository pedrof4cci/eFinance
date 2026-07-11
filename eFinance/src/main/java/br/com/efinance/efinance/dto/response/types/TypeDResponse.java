package br.com.efinance.efinance.dto.response.types;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class TypeDResponse {
    private UUID id;
    private String description;
}
