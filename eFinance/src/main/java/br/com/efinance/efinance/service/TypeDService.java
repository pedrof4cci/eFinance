package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.types.TypeDRequest;
import br.com.efinance.efinance.dto.response.types.TypeDResponse;
import br.com.efinance.efinance.entity.TypeDeposit;
import br.com.efinance.efinance.repository.DepositRepository;
import br.com.efinance.efinance.repository.TypeDepositRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TypeDService {

    private final TypeDepositRepository repository;
    private final DepositRepository depositRepository;

    public TypeDResponse create(TypeDRequest request) {

        if (request.getType_name() == null || request.getType_name().isBlank()) {
            throw new IllegalArgumentException("$O tipo não pode ser vazio");
        }

        TypeDeposit td = new TypeDeposit();
        td.setType_name(request.getType_name());

        return toResponse(repository.save(td));
    }

    public List<TypeDResponse> findAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public TypeDResponse update(UUID id, TypeDRequest request) {
        TypeDeposit td = repository.findById(id)
                        .orElseThrow(() -> new IllegalArgumentException("$id não encontrado"));

        td.setType_name(request.getType_name());

        return toResponse(repository.save(td));
    }

    public void delete(UUID id) {
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("$Tipo de deposito não encontrado");
        }
        if (depositRepository.existsByTypeDeposit_Id(id)) {
            throw new IllegalArgumentException("$Possui depósitos vinculados, apague os depósitos para seguir com a exclusão");
        }
        repository.deleteById(id);
    }

    private TypeDResponse toResponse(TypeDeposit td) {
        return new TypeDResponse(td.getId(), td.getType_name());
    }
}
