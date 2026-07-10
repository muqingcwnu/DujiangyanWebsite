package com.dujiangyan.heritage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
        @NotBlank @Size(min = 2, max = 64) String username,
        @NotBlank @Size(min = 4, max = 128) String password
) {}
