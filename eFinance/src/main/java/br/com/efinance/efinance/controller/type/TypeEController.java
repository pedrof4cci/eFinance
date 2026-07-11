package br.com.efinance.efinance.controller.type;

import br.com.efinance.efinance.dto.request.types.TypeERequest;
import br.com.efinance.efinance.dto.response.types.TypeEResponse;
import br.com.efinance.efinance.service.TypeEService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/type/expense")
@RequiredArgsConstructor
public class TypeEController {

    private final TypeEService service;

    @GetMapping
    public ResponseEntity<List<TypeEResponse>> findAll() {
        return ResponseEntity.ok(service.findAll());
    }

    @PostMapping
    public ResponseEntity<TypeEResponse> create(@RequestBody TypeERequest request) {
        return ResponseEntity.ok(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TypeEResponse> update(@PathVariable UUID id,@RequestBody TypeERequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@RequestBody UUID id){
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
