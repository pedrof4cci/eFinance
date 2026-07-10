package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.EconomiasRequest;
import br.com.efinance.efinance.dto.response.EconomiasResponse;
import br.com.efinance.efinance.entity.Economias;
import br.com.efinance.efinance.entity.TypeEconomia;
import br.com.efinance.efinance.repository.EconomiaRepository;
import br.com.efinance.efinance.repository.TypeEcoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EconomiasService {

    private final EconomiaRepository repository;
    private final TypeEcoRepository tRepository;

    public List<EconomiasResponse> findAll(LocalDate start, LocalDate end) {
        List<Economias> economias;

        if(start != null && end != null){
            LocalDateTime startAt = start.atStartOfDay();
            LocalDateTime endAt = end.atTime(23,59,59);
            economias = repository.findByDateBetween(startAt, endAt);
        } else {
            economias = repository.findAll();
        }

        return economias.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public EconomiasResponse create(EconomiasRequest request) {
        TypeEconomia tEco = tRepository.findById(request.getIdTypeEco())
                .orElseThrow(() -> new IllegalArgumentException("Id não encontrado para update"));

        Economias eco = new Economias();
        eco.setTypeEconomia(tEco);
        eco.setAmount(request.getAmount());
        eco.setDate(request.getDate() != null? request.getDate() : LocalDateTime.now());


        return toResponse(repository.save(eco));
    }


    public EconomiasResponse update(UUID id, EconomiasRequest request){
        Economias eco = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Id não encontrado para update"));

        TypeEconomia tEco = tRepository.findById(request.getIdTypeEco())
                .orElseThrow(() -> new IllegalArgumentException("Id não encontrado para update"));

        eco.setTypeEconomia(tEco);
        eco.setAmount(request.getAmount());
        eco.setDate(request.getDate());

        return toResponse(repository.save(eco));
    }

    public void delete(UUID id) {
        if(!repository.existsById(id)) {
            throw new IllegalArgumentException("id não encontrado para exclusao");
        }
        repository.deleteById(id);
    }

    public EconomiasResponse toResponse(Economias eco){
        return new EconomiasResponse(eco.getId(), eco.getTypeEconomia().getId(), eco.getAmount(), eco.getDate());
    }
}
