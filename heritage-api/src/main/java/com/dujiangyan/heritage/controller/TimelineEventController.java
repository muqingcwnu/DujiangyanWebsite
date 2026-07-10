package com.dujiangyan.heritage.controller;

import com.dujiangyan.heritage.dto.TimelineEventRequest;
import com.dujiangyan.heritage.entity.TimelineEvent;
import com.dujiangyan.heritage.service.TimelineEventService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timeline")
public class TimelineEventController {

    private final TimelineEventService service;

    public TimelineEventController(TimelineEventService service) {
        this.service = service;
    }

    @GetMapping
    public List<TimelineEvent> list() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public TimelineEvent get(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public TimelineEvent create(@Valid @RequestBody TimelineEventRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public TimelineEvent update(@PathVariable Long id, @Valid @RequestBody TimelineEventRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
