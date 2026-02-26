package com.portfolio.service;

import com.portfolio.model.InteractionLog;
import com.portfolio.repository.InteractionLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InteractionLogService {

    private final InteractionLogRepository interactionLogRepository;

    public List<InteractionLog> getAllLogs() {
        return interactionLogRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<InteractionLog> getLogsByAction(String actionType) {
        return interactionLogRepository.findByActionType(actionType);
    }

    public InteractionLog logInteraction(String actionType, String details, String ipAddress, String userAgent) {
        InteractionLog log = InteractionLog.builder()
                .actionType(actionType)
                .details(details)
                .ipAddress(ipAddress)
                .userAgent(userAgent)
                .build();
        return interactionLogRepository.save(log);
    }
}
