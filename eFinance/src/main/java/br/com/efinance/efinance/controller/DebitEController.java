package br.com.efinance.efinance.controller;

import br.com.efinance.efinance.dto.request.DebitERequest;
import br.com.efinance.efinance.dto.response.DebitEResponse;
import br.com.efinance.efinance.service.DebitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/expense/debit")
@RequiredArgsConstructor
public class DebitEController {

    public final DebitService service;

    @GetMapping
    public ResponseEntity<List<DebitEResponse>> findAll(
            @RequestParam(required = false) LocalDate start,
            @RequestParam(required = false) LocalDate end ){
        return ResponseEntity.ok(service.findAll(start, end));
    }

    @PostMapping
    public ResponseEntity<DebitEResponse> create(@RequestBody DebitERequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DebitEResponse> update(@PathVariable UUID id, @RequestBody DebitERequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
