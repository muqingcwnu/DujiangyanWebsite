package com.dujiangyan.heritage.service;

import com.dujiangyan.heritage.dto.GalleryItemRequest;
import com.dujiangyan.heritage.entity.GalleryItem;
import com.dujiangyan.heritage.repository.GalleryItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class GalleryItemService {

    private final GalleryItemRepository repository;

    public GalleryItemService(GalleryItemRepository repository) {
        this.repository = repository;
    }

    public List<GalleryItem> listAll() {
        return repository.findAllByOrderBySortOrderAsc();
    }

    public GalleryItem getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Gallery item not found"));
    }

    @Transactional
    public GalleryItem create(GalleryItemRequest request) {
        return repository.save(mapToEntity(new GalleryItem(), request));
    }

    @Transactional
    public GalleryItem update(Long id, GalleryItemRequest request) {
        GalleryItem item = getById(id);
        return repository.save(mapToEntity(item, request));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Gallery item not found");
        }
        repository.deleteById(id);
    }

    private GalleryItem mapToEntity(GalleryItem item, GalleryItemRequest request) {
        item.setCategory(request.category());
        item.setSrc(request.src());
        item.setAltEn(request.altEn());
        item.setAltCn(request.altCn());
        item.setCaptionEn(request.captionEn());
        item.setCaptionCn(request.captionCn());
        item.setSortOrder(request.sortOrder());
        return item;
    }
}
