package com.portfolio.controller;

import com.portfolio.dto.FeedbackDTO;
import com.portfolio.model.Feedback;
import com.portfolio.service.FeedbackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> submitFeedback(@Valid @RequestBody FeedbackDTO dto) {
        Feedback saved = feedbackService.submitFeedback(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "Feedback submitted successfully",
                "id", saved.getId()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    @GetMapping("/unreviewed")
    public ResponseEntity<List<Feedback>> getUnreviewedFeedback() {
        return ResponseEntity.ok(feedbackService.getUnreviewedFeedback());
    }

    @PatchMapping("/{id}/review")
    public ResponseEntity<Map<String, Object>> markAsReviewed(@PathVariable Long id) {
        feedbackService.markAsReviewed(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Marked as reviewed"));
    }
}
