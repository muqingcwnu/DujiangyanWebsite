package com.dujiangyan.heritage.controller;

import com.dujiangyan.heritage.dto.GalleryItemRequest;
import com.dujiangyan.heritage.entity.GalleryItem;
import com.dujiangyan.heritage.service.GalleryItemService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gallery")
public class GalleryItemController {

    private final GalleryItemService service;

    public GalleryItemController(GalleryItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<GalleryItem> list() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public GalleryItem get(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public GalleryItem create(@Valid @RequestBody GalleryItemRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public GalleryItem update(@PathVariable Long id, @Valid @RequestBody GalleryItemRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
