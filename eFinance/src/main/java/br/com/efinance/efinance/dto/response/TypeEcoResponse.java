package br.com.efinance.efinance.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
public class TypeEcoResponse {
    private UUID id;
    private String type_name;
}
