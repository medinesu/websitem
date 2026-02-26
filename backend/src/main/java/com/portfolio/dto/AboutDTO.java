package com.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AboutDTO {

    @NotBlank(message = "Title is required")
    @Size(max = 100)
    private String title;

    @NotBlank(message = "Bio is required")
    private String bio;

    private String bioSecondary;

    @Size(max = 10)
    private String language;

    private Integer yearsExperience;
    private Integer projectsCompleted;
    private Integer technologies;
    private Integer certifications;
}
