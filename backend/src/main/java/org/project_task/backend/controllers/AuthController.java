package org.project_task.backend.controllers;

import org.project_task.backend.dto.LoginDTO;
import org.project_task.backend.entities.Users;
import org.project_task.backend.repositories.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RestController
@RequestMapping("/api/auth/")
public class AuthController {
    UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /*@PostMapping("/login")
    public ResponseEntity<Users> loginUser(@RequestBody LoginDTO requestBody) {
        if (requestBody.email() == null || requestBody.password() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Users user = userRepository.findUsersByEmail(requestBody.email());

        if (user != null) {
            return ResponseEntity.ok().body(user);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }*/
}
