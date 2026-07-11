package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.types.TypeERequest;
import br.com.efinance.efinance.dto.response.types.TypeEResponse;
import br.com.efinance.efinance.entity.TypeExpense;
import br.com.efinance.efinance.repository.CreditExpenseRepository;
import br.com.efinance.efinance.repository.DebitExpenseRepository;
import br.com.efinance.efinance.repository.TypeExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TypeEService {

    private final TypeExpenseRepository repository;
    private final DebitExpenseRepository dRepository;
    private final CreditExpenseRepository cRepository;

    public List<TypeEResponse> findAll(){
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public TypeEResponse create(TypeERequest request) {

        if(request.getType_name() == null || request.getType_name().isBlank()) {
            throw new IllegalArgumentException("O nome do tipo de despesa não pode ser vazio");
        }

        TypeExpense te = new TypeExpense();
        te.setType_name(request.getType_name());
        return toResponse(repository.save(te));
    }

    public TypeEResponse update(UUID id, TypeERequest request){
        TypeExpense te = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("id não encontrado"));

        te.setType_name(request.getType_name());
        return toResponse(repository.save(te));
    }

    public void delete (UUID id){
        if (!repository.existsById(id)){
            throw new IllegalArgumentException("id para exclusão não encontrado.");
        }
        if(dRepository.existsByTypeExpense_Id(id) || cRepository.existsByTypeExpense_Id(id)){
            throw new IllegalArgumentException("existe um vinculo de despesa atribuido nessa categoria, necessário apagar os vingulos para continuar...");
        }
        repository.deleteById(id);
    }

    public TypeEResponse toResponse(TypeExpense te){
        return new TypeEResponse(te.getId(), te.getType_name());
    }
}
