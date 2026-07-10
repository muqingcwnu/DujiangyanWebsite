package com.dujiangyan.heritage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TimelineEventRequest(
        @NotBlank @Size(max = 32) String eventYear,
        @NotBlank @Size(max = 256) String titleEn,
        @NotBlank @Size(max = 256) String titleCn,
        @NotBlank String bodyEn,
        @NotBlank String bodyCn,
        int sortOrder
) {}
