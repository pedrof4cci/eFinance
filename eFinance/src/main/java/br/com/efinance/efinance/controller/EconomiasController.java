package br.com.efinance.efinance.controller;

import br.com.efinance.efinance.dto.request.EconomiasRequest;
import br.com.efinance.efinance.dto.response.EconomiasResponse;
import br.com.efinance.efinance.repository.EconomiaRepository;
import br.com.efinance.efinance.service.EconomiasService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/economias")
@RequiredArgsConstructor
public class EconomiasController {

    private final EconomiasService service;

    @GetMapping
    public ResponseEntity<List<EconomiasResponse>> listAll(
            @RequestParam(required = false) LocalDate start,
            @RequestParam(required = false) LocalDate end ) {
        return ResponseEntity.ok(service.findAll(start, end));
    }

    @PostMapping
    public ResponseEntity<EconomiasResponse> create(@RequestBody EconomiasRequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<EconomiasResponse> update(@PathVariable UUID id, @RequestBody EconomiasRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
