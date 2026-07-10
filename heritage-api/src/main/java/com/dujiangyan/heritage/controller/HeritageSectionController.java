package com.dujiangyan.heritage.controller;

import com.dujiangyan.heritage.dto.HeritageSectionRequest;
import com.dujiangyan.heritage.entity.HeritageSection;
import com.dujiangyan.heritage.service.HeritageSectionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/heritage")
public class HeritageSectionController {

    private final HeritageSectionService service;

    public HeritageSectionController(HeritageSectionService service) {
        this.service = service;
    }

    @GetMapping
    public List<HeritageSection> list(@RequestParam(required = false, defaultValue = "false") boolean all) {
        return all ? service.listAll() : service.listPublished();
    }

    @GetMapping("/{id}")
    public HeritageSection get(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public HeritageSection create(@Valid @RequestBody HeritageSectionRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public HeritageSection update(@PathVariable Long id, @Valid @RequestBody HeritageSectionRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
