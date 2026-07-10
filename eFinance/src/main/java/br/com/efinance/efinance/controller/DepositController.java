package br.com.efinance.efinance.controller;

import br.com.efinance.efinance.dto.request.DepositRequest;
import br.com.efinance.efinance.dto.response.DepositResponse;
import br.com.efinance.efinance.service.DepositService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/deposits")
@RequiredArgsConstructor
public class DepositController {

    private final DepositService service;

    @GetMapping
    public ResponseEntity<List<DepositResponse>> findAll(
            @RequestParam(required = false)LocalDate start,
            @RequestParam(required = false)LocalDate end ){
        return ResponseEntity.ok(service.findAll(start, end));
    }

    @PostMapping
    public ResponseEntity<DepositResponse> create(@RequestBody DepositRequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DepositResponse> update(@PathVariable UUID id, @RequestBody DepositRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
