package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.TypeEcoRequest;
import br.com.efinance.efinance.dto.response.TypeEcoResponse;
import br.com.efinance.efinance.entity.TypeEconomia;
import br.com.efinance.efinance.repository.EconomiaRepository;
import br.com.efinance.efinance.repository.TypeEcoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TypeEcoService {

    private final TypeEcoRepository repository;
    private final EconomiaRepository ecoRepository;

    public List<TypeEcoResponse> listAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public TypeEcoResponse create(TypeEcoRequest request){
        if(request.getType_name() == null || request.getType_name().isBlank()) {
            throw new IllegalArgumentException("tá pangando? tá sem nome po");
        }

        TypeEconomia eco = new TypeEconomia();
        eco.setType_name(request.getType_name());
        return toResponse(repository.save(eco));
    }

    public TypeEcoResponse update(UUID id, TypeEcoRequest request){
        TypeEconomia eco = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Id não encontrado paizao"));

        eco.setType_name(request.getType_name());
        return toResponse(repository.save(eco));
    }

    public void delete(UUID id) {
        if(!repository.existsById(id)) {
            throw new IllegalArgumentException("id para exclusão não encontrado.");
        }
        if(ecoRepository.existsByTypeEconomia_Id(id)) {
            throw new IllegalArgumentException("existe um vinculo de despesa atribuido nessa categoria.");
        }
    }




    public TypeEcoResponse toResponse(TypeEconomia eco){
        return new TypeEcoResponse(eco.getId(), eco.getType_name());
    }
}
