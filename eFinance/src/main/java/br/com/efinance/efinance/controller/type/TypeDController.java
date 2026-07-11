package br.com.efinance.efinance.controller.type;

import br.com.efinance.efinance.dto.request.types.TypeDRequest;
import br.com.efinance.efinance.dto.response.types.TypeDResponse;
import br.com.efinance.efinance.service.TypeDService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/type/deposit")
@RequiredArgsConstructor
public class TypeDController {

    private final TypeDService service;

    @GetMapping
    public ResponseEntity<List<TypeDResponse>> findAll() { return ResponseEntity.ok(service.findAll()); }

    @PostMapping
    public ResponseEntity<TypeDResponse> create(@RequestBody TypeDRequest resquest) {
        return ResponseEntity.ok(service.create(resquest));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TypeDResponse> update(@PathVariable UUID id, @RequestBody TypeDRequest resquest) {
        return ResponseEntity.ok(service.update(id, resquest));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
