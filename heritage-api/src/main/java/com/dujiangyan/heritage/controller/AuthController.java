package com.dujiangyan.heritage.controller;

import com.dujiangyan.heritage.dto.LoginRequest;
import com.dujiangyan.heritage.dto.LoginResponse;
import com.dujiangyan.heritage.dto.UserProfileResponse;
import com.dujiangyan.heritage.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserProfileResponse me() {
        return authService.currentUser();
    }
}
