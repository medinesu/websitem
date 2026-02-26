package com.portfolio.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "about_data")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AboutData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String bio;

    @Column(columnDefinition = "TEXT")
    private String bioSecondary;

    @Column(length = 10)
    @Builder.Default
    private String language = "en";

    private Integer yearsExperience;
    private Integer projectsCompleted;
    private Integer technologies;
    private Integer certifications;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;
}
