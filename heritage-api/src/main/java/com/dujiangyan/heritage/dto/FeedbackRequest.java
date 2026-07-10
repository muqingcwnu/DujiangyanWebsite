package com.dujiangyan.heritage.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FeedbackRequest(
        @Size(max = 64) String sectionKey,
        @Min(1) @Max(5) int rating,
        @NotBlank String message
) {}
