package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.DebitERequest;
import br.com.efinance.efinance.dto.response.DebitEResponse;
import br.com.efinance.efinance.entity.DebitExpense;
import br.com.efinance.efinance.entity.TypeExpense;
import br.com.efinance.efinance.repository.DebitExpenseRepository;
import br.com.efinance.efinance.repository.TypeExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DebitService {

    private final TypeExpenseRepository typeExpenseRepository;
    private final DebitExpenseRepository repository;

    public List<DebitEResponse> findAll(LocalDate start, LocalDate end) {
        List<DebitExpense> debitExpenses;

        if(start != null && end != null){
            LocalDateTime startAt = start.atStartOfDay();
            LocalDateTime endAt = end.atTime(23,59,59);
            debitExpenses = repository.findByDateBetween(startAt, endAt);
        } else {
            debitExpenses = repository.findAll();
        }

        return debitExpenses.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public DebitEResponse create(DebitERequest request){
        TypeExpense typeExpense = typeExpenseRepository.findById(request.getTypeExpenseId())
                .orElseThrow(() -> new IllegalArgumentException("tipo de despesa não encontrado."));

        DebitExpense de = new DebitExpense();
        de.setTypeExpense(typeExpense);
        de.setDescription(request.getDescription());
        de.setAmount(request.getAmount());
        de.setDate(request.getDate() != null? request.getDate() : LocalDateTime.now());

        return toResponse(repository.save(de));
    }

    public DebitEResponse update(UUID id,DebitERequest request){
        DebitExpense de = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("id não encontrado"));

        TypeExpense typeExpense = typeExpenseRepository.findById(request.getTypeExpenseId())
                .orElseThrow(() -> new IllegalArgumentException("tipo de despesa não encontrado."));

        de.setTypeExpense(typeExpense);
        de.setDescription(request.getDescription());
        de.setAmount(request.getAmount());
        de.setDate(request.getDate());

        return toResponse(repository.save(de));
    }

    public void delete(UUID id) {
        if(!repository.existsById(id)){
            throw new IllegalArgumentException("Id não encontrado");
        }
        repository.deleteById(id);
    }

    public DebitEResponse toResponse(DebitExpense de){
        return new DebitEResponse(
                de.getId(),
                de.getTypeExpense().getId(),
                de.getDescription(),
                de.getAmount(),
                de.getDate()
        );
    }
}
