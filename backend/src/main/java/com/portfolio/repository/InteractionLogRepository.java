package com.portfolio.repository;

import com.portfolio.model.InteractionLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InteractionLogRepository extends JpaRepository<InteractionLog, Long> {
    List<InteractionLog> findAllByOrderByCreatedAtDesc();
    List<InteractionLog> findByActionType(String actionType);
}
