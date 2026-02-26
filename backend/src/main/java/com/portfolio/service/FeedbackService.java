package com.portfolio.service;

import com.portfolio.dto.FeedbackDTO;
import com.portfolio.model.Feedback;
import com.portfolio.model.InteractionLog;
import com.portfolio.repository.FeedbackRepository;
import com.portfolio.repository.InteractionLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final InteractionLogRepository interactionLogRepository;

    @Transactional
    public Feedback submitFeedback(FeedbackDTO dto) {
        Feedback feedback = Feedback.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .type(dto.getType() != null ? dto.getType() : "general")
                .message(dto.getMessage())
                .build();

        Feedback saved = feedbackRepository.save(feedback);
        log.info("Feedback submitted by: {} <{}>, type: {}", dto.getName(), dto.getEmail(), dto.getType());

        InteractionLog logEntry = InteractionLog.builder()
                .actionType("FEEDBACK_SUBMITTED")
                .details("Feedback (" + dto.getType() + ") from " + dto.getName())
                .feedback(saved)
                .build();
        interactionLogRepository.save(logEntry);

        return saved;
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Feedback> getUnreviewedFeedback() {
        return feedbackRepository.findByIsReviewedFalseOrderByCreatedAtDesc();
    }

    @Transactional
    public void markAsReviewed(Long id) {
        feedbackRepository.findById(id).ifPresent(fb -> {
            fb.setIsReviewed(true);
            feedbackRepository.save(fb);
        });
    }
}
