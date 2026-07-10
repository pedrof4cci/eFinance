package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.CreditERequest;
import br.com.efinance.efinance.dto.response.CreditEResponse;
import br.com.efinance.efinance.entity.CreditExpense;
import br.com.efinance.efinance.entity.TypeExpense;
import br.com.efinance.efinance.repository.CreditExpenseRepository;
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
public class CreditService {
    private final CreditExpenseRepository repository;
    private final TypeExpenseRepository typeExpenseRepository;

    public List<CreditEResponse> listAll(LocalDate start, LocalDate end){
        List<CreditExpense> creditExpenses;

        if(start != null && end != null){
            LocalDateTime startAt = start.atStartOfDay();
            LocalDateTime endAt = end.atTime(23,59,59);
            creditExpenses = repository.findByDateBetween(startAt, endAt);
        } else {
            creditExpenses = repository.findAll();
        }

        return creditExpenses.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public CreditEResponse create(CreditERequest request) {
        TypeExpense te = typeExpenseRepository.findById(request.getTypeExpenseId())
                .orElseThrow(() -> new IllegalArgumentException("tipo de despesa não encontrado"));

        CreditExpense ce = new CreditExpense();
        ce.setTypeExpense(te); //para o type que já buscamos
        ce.setDescription(request.getDescription());
        ce.setParcels(request.getParcels());
        ce.setAmount(request.getAmount());
        ce.setDate(request.getDate() != null ? request.getDate() : LocalDateTime.now());

        return toResponse(repository.save(ce));
    }

    public CreditEResponse update(UUID id, CreditERequest request) {
        CreditExpense ce = repository.findById(id)
                        .orElseThrow(() -> new IllegalArgumentException("despesa não encontrada"));

        TypeExpense te = typeExpenseRepository.findById(request.getTypeExpenseId())
                .orElseThrow(() -> new IllegalArgumentException("tipo de despesa não encontrado"));


        ce.setTypeExpense(te);
        ce.setDescription(request.getDescription());
        ce.setParcels(request.getParcels());
        ce.setAmount(request.getAmount());
        ce.setDate(request.getDate());

        return toResponse(repository.save(ce));
    }

    public void delete(UUID id) {
        if (!repository.existsById(id)){
            throw new IllegalArgumentException("Despesa não encontrada");
        }
        repository.deleteById(id);
    }

    public CreditEResponse toResponse(CreditExpense ce){
        return new CreditEResponse(
            ce.getId(),
            ce.getTypeExpense().getId(),
            ce.getDescription(),
            ce.getParcels(),
            ce.getAmount(),
            ce.getDate()
        );
    }
}
