package org.project_task.backend.controllers;

import org.project_task.backend.dto.CodeDTO;
import org.project_task.backend.services.VerifyTokenService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/verify")
public class VerifyTokenController {

    private final VerifyTokenService verifyTokenService;

    public VerifyTokenController(VerifyTokenService verifyTokenService) {
        this.verifyTokenService = verifyTokenService;
    }

    @PostMapping
    public ResponseEntity<?> verifyToken(@AuthenticationPrincipal UserDetails details, @RequestBody CodeDTO code) {
        System.out.println(code.code());
        return verifyTokenService.verifyUser(details, Integer.valueOf(code.code()));
    }

    @PostMapping("/resend")
    public ResponseEntity<?> resendCode(@AuthenticationPrincipal UserDetails details) {
        return verifyTokenService.resendCodeService(details);
    }
}
