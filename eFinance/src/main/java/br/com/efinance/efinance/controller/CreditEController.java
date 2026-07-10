package br.com.efinance.efinance.controller;

import br.com.efinance.efinance.dto.request.CreditERequest;
import br.com.efinance.efinance.dto.response.CreditEResponse;
import br.com.efinance.efinance.service.CreditService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/expense/credit")
@RequiredArgsConstructor
public class CreditEController {

    private final CreditService service;

    @GetMapping
    public ResponseEntity<List<CreditEResponse>> listAll(
            @RequestParam(required = false) LocalDate start,
            @RequestParam(required = false) LocalDate end ){
        return ResponseEntity.ok(service.listAll(start, end));
    }

    @PostMapping
    public ResponseEntity<CreditEResponse> create(@RequestBody CreditERequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CreditEResponse> update(@PathVariable UUID id, @RequestBody CreditERequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
