package com.portfolio.service;

import com.portfolio.dto.ContactDTO;
import com.portfolio.model.InteractionLog;
import com.portfolio.model.Message;
import com.portfolio.repository.InteractionLogRepository;
import com.portfolio.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class ContactService {

    private final MessageRepository messageRepository;
    private final InteractionLogRepository interactionLogRepository;

    @Transactional
    public Message processContactForm(ContactDTO dto) {
        Message message = Message.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .subject(dto.getSubject())
                .content(dto.getMessage())
                .build();

        Message saved = messageRepository.save(message);
        log.info("Contact form submitted by: {} <{}>", dto.getName(), dto.getEmail());

        InteractionLog logEntry = InteractionLog.builder()
                .actionType("CONTACT_FORM")
                .details("Contact form from " + dto.getName())
                .message(saved)
                .build();
        interactionLogRepository.save(logEntry);

        return saved;
    }
}
