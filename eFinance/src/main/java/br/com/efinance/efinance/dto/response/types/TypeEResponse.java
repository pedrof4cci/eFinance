package br.com.efinance.efinance.dto.response.types;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TypeEResponse {
    private UUID id;
    private String type_name;
}
