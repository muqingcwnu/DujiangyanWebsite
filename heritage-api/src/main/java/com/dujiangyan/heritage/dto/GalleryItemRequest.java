package com.dujiangyan.heritage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record GalleryItemRequest(
        @NotBlank @Size(max = 32) String category,
        @NotBlank @Size(max = 512) String src,
        @NotBlank @Size(max = 256) String altEn,
        @NotBlank @Size(max = 256) String altCn,
        @NotBlank @Size(max = 512) String captionEn,
        @NotBlank @Size(max = 512) String captionCn,
        int sortOrder
) {}
