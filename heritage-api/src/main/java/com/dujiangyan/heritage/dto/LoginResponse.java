package com.dujiangyan.heritage.dto;

import com.dujiangyan.heritage.entity.Role;

public record LoginResponse(
        String token,
        String username,
        Role role
) {}
