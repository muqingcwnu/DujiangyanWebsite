package com.dujiangyan.heritage.service;

import com.dujiangyan.heritage.dto.TimelineEventRequest;
import com.dujiangyan.heritage.entity.TimelineEvent;
import com.dujiangyan.heritage.repository.TimelineEventRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class TimelineEventService {

    private final TimelineEventRepository repository;

    public TimelineEventService(TimelineEventRepository repository) {
        this.repository = repository;
    }

    public List<TimelineEvent> listAll() {
        return repository.findAllByOrderBySortOrderAsc();
    }

    public TimelineEvent getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Timeline event not found"));
    }

    @Transactional
    public TimelineEvent create(TimelineEventRequest request) {
        return repository.save(mapToEntity(new TimelineEvent(), request));
    }

    @Transactional
    public TimelineEvent update(Long id, TimelineEventRequest request) {
        TimelineEvent event = getById(id);
        return repository.save(mapToEntity(event, request));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Timeline event not found");
        }
        repository.deleteById(id);
    }

    private TimelineEvent mapToEntity(TimelineEvent event, TimelineEventRequest request) {
        event.setEventYear(request.eventYear());
        event.setTitleEn(request.titleEn());
        event.setTitleCn(request.titleCn());
        event.setBodyEn(request.bodyEn());
        event.setBodyCn(request.bodyCn());
        event.setSortOrder(request.sortOrder());
        return event;
    }
}
