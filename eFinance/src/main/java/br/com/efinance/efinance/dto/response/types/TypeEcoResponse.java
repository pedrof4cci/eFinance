package br.com.efinance.efinance.dto.response.types;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.UUID;

@Data
@AllArgsConstructor
public class TypeEcoResponse {
    private UUID id;
    private String type_name;
}
