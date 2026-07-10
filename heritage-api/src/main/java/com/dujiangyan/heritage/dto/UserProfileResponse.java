package com.dujiangyan.heritage.dto;

import com.dujiangyan.heritage.entity.Role;

public record UserProfileResponse(
        Long id,
        String username,
        Role role
) {}
