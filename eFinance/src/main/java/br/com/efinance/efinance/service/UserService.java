package br.com.efinance.efinance.service;

import br.com.efinance.efinance.dto.request.auth.UserRequest;
import br.com.efinance.efinance.dto.response.auth.UserResponse;
import br.com.efinance.efinance.entity.User;
import br.com.efinance.efinance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;

    public UserResponse create(UserRequest request) {
        if ( (request.getEmail() == null || request.getEmail().isBlank()) || (request.getPassword() == null || request.getPassword().isBlank()) ) {
            throw new IllegalArgumentException("email e senha não podem ser vazios");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        return toResponse(repository.save(user));
    }

    public UserResponse login(UserRequest request) {
        if ( (request.getEmail() == null || request.getEmail().isBlank()) || (request.getPassword() == null || request.getPassword().isBlank()) ) {
            throw new IllegalArgumentException("email e senha não podem ser vazios");
        }

        User user = repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Email ou senha inválidos"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("Email ou senha inválidos");
        }

        return toResponse(user);
    }




    public UserResponse toResponse(User user) {
        return new UserResponse(user.getId(), user.getEmail());
    }
}
