package com.portfolio.service;

import com.portfolio.dto.MessageDTO;
import com.portfolio.model.InteractionLog;
import com.portfolio.model.Message;
import com.portfolio.repository.InteractionLogRepository;
import com.portfolio.repository.MessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MessageService {

    private final MessageRepository messageRepository;
    private final InteractionLogRepository interactionLogRepository;

    @Transactional
    public Message saveMessage(MessageDTO dto) {
        Message message = Message.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .subject(dto.getSubject())
                .content(dto.getMessage())
                .build();

        Message saved = messageRepository.save(message);
        log.info("New message saved from: {} <{}>", dto.getName(), dto.getEmail());

        InteractionLog logEntry = InteractionLog.builder()
                .actionType("MESSAGE_SENT")
                .details("Message from " + dto.getName() + ": " + dto.getSubject())
                .message(saved)
                .build();
        interactionLogRepository.save(logEntry);

        return saved;
    }

    public List<Message> getAllMessages() {
        return messageRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Message> getUnreadMessages() {
        return messageRepository.findByIsReadFalseOrderByCreatedAtDesc();
    }

    @Transactional
    public void markAsRead(Long id) {
        messageRepository.findById(id).ifPresent(msg -> {
            msg.setIsRead(true);
            messageRepository.save(msg);
        });
    }
}
