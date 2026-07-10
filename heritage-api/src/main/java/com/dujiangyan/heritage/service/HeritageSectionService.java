package com.dujiangyan.heritage.service;

import com.dujiangyan.heritage.dto.HeritageSectionRequest;
import com.dujiangyan.heritage.entity.HeritageSection;
import com.dujiangyan.heritage.repository.HeritageSectionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class HeritageSectionService {

    private final HeritageSectionRepository repository;

    public HeritageSectionService(HeritageSectionRepository repository) {
        this.repository = repository;
    }

    public List<HeritageSection> listPublished() {
        return repository.findAllByPublishedTrueOrderBySortOrderAsc();
    }

    public List<HeritageSection> listAll() {
        return repository.findAll();
    }

    public HeritageSection getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Section not found"));
    }

    @Transactional
    public HeritageSection create(HeritageSectionRequest request) {
        if (repository.existsBySectionKey(request.sectionKey())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Section key already exists");
        }
        return repository.save(mapToEntity(new HeritageSection(), request));
    }

    @Transactional
    public HeritageSection update(Long id, HeritageSectionRequest request) {
        HeritageSection section = getById(id);
        if (!section.getSectionKey().equals(request.sectionKey())
                && repository.existsBySectionKey(request.sectionKey())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Section key already exists");
        }
        return repository.save(mapToEntity(section, request));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Section not found");
        }
        repository.deleteById(id);
    }

    private HeritageSection mapToEntity(HeritageSection section, HeritageSectionRequest request) {
        section.setSectionKey(request.sectionKey());
        section.setTitleEn(request.titleEn());
        section.setTitleCn(request.titleCn());
        section.setBodyEn(request.bodyEn());
        section.setBodyCn(request.bodyCn());
        section.setImageUrl(request.imageUrl());
        section.setSortOrder(request.sortOrder());
        section.setPublished(request.published());
        return section;
    }
}
