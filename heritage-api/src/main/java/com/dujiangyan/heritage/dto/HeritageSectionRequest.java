package com.dujiangyan.heritage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record HeritageSectionRequest(
        @NotBlank @Size(max = 64) String sectionKey,
        @NotBlank @Size(max = 256) String titleEn,
        @NotBlank @Size(max = 256) String titleCn,
        @NotBlank String bodyEn,
        @NotBlank String bodyCn,
        @Size(max = 512) String imageUrl,
        int sortOrder,
        boolean published
) {}
