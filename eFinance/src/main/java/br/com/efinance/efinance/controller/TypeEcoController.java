package br.com.efinance.efinance.controller;

import br.com.efinance.efinance.dto.request.TypeEcoRequest;
import br.com.efinance.efinance.dto.response.TypeEcoResponse;
import br.com.efinance.efinance.repository.TypeEcoRepository;
import br.com.efinance.efinance.service.TypeEcoService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/type/eco")
@RequiredArgsConstructor
public class TypeEcoController {

    private final TypeEcoService service;

    @GetMapping
    public ResponseEntity<List<TypeEcoResponse>> findAll() {
        return ResponseEntity.ok(service.listAll());
    }

    @PostMapping
    public ResponseEntity<TypeEcoResponse> create(@RequestBody TypeEcoRequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TypeEcoResponse> update(@PathVariable UUID id,@RequestBody TypeEcoRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
