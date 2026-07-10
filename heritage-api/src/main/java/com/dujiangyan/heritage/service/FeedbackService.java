package com.dujiangyan.heritage.service;

import com.dujiangyan.heritage.dto.FeedbackRequest;
import com.dujiangyan.heritage.entity.Feedback;
import com.dujiangyan.heritage.repository.FeedbackRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackRepository repository;
    private final AuthService authService;

    public FeedbackService(FeedbackRepository repository, AuthService authService) {
        this.repository = repository;
        this.authService = authService;
    }

    public List<Feedback> listAll() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public Feedback create(FeedbackRequest request) {
        Feedback feedback = new Feedback();
        feedback.setUserId(authService.getCurrentUserEntity().getId());
        feedback.setSectionKey(request.sectionKey());
        feedback.setRating(request.rating());
        feedback.setMessage(request.message());
        return repository.save(feedback);
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Feedback not found");
        }
        repository.deleteById(id);
    }
}
