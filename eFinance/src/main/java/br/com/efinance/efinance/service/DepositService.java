package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.DepositRequest;
import br.com.efinance.efinance.dto.response.DepositResponse;
import br.com.efinance.efinance.entity.Deposit;
import br.com.efinance.efinance.entity.TypeDeposit;
import br.com.efinance.efinance.repository.DepositRepository;
import br.com.efinance.efinance.repository.TypeDepositRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DepositService {

    private final DepositRepository repository;
    private final TypeDepositRepository typeDepositRepository;

    public List<DepositResponse> findAll() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public DepositResponse create(DepositRequest depositRequest) {

        // busca o ID do tipo de deposito para atribuir
        TypeDeposit typeDeposit = typeDepositRepository.findById(depositRequest.getTypeDepositId())
                .orElseThrow(() -> new IllegalArgumentException("TypeDeposit não encontrado"));

        Deposit deposit = new Deposit();
        deposit.setTypeDeposit(typeDeposit);
        deposit.setDescription(depositRequest.getDescription());
        deposit.setAmount(depositRequest.getAmount());

        // ternario pra validar se a data é nula
        deposit.setDate(depositRequest.getDate() != null ? depositRequest.getDate() : LocalDateTime.now());

        return toResponse(repository.save(deposit));
    }

    public DepositResponse update(UUID id, DepositRequest request) {
        Deposit dep = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("deposito não encontrado"));

        TypeDeposit typeDeposit = typeDepositRepository.findById(request.getTypeDepositId())
                .orElseThrow(() -> new IllegalArgumentException("TypeDeposit não encontrado"));


        dep.setTypeDeposit(typeDeposit);
        dep.setDescription(request.getDescription());
        dep.setAmount(request.getAmount());
        dep.setDate(request.getDate());

        return toResponse(repository.save(dep));
    }

    public void delete(UUID id) {
        if(!repository.existsById(id)) {
            throw new IllegalArgumentException("Deposito não encontrado");
        }
        repository.deleteById(id);
    }

    private DepositResponse toResponse(Deposit d) {
        return new DepositResponse(
                d.getId(),
                d.getTypeDeposit().getId(),
                d.getDescription(),
                d.getAmount(),
                d.getDate()
        );
    }
}
