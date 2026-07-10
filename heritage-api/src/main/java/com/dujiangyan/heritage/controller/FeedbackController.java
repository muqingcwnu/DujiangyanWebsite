package com.dujiangyan.heritage.controller;

import com.dujiangyan.heritage.dto.FeedbackRequest;
import com.dujiangyan.heritage.entity.Feedback;
import com.dujiangyan.heritage.service.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService service;

    public FeedbackController(FeedbackService service) {
        this.service = service;
    }

    @GetMapping
    public List<Feedback> list() {
        return service.listAll();
    }

    @PostMapping
    public Feedback create(@Valid @RequestBody FeedbackRequest request) {
        return service.create(request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
