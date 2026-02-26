package com.portfolio.service;

import com.portfolio.dto.AboutDTO;
import com.portfolio.model.AboutData;
import com.portfolio.repository.AboutRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AboutService {

    private final AboutRepository aboutRepository;

    public Optional<AboutData> getAbout(String language) {
        return aboutRepository.findFirstByLanguageOrderByUpdatedAtDesc(language);
    }

    @Transactional
    public AboutData saveAbout(AboutDTO dto) {
        AboutData about = AboutData.builder()
                .title(dto.getTitle())
                .bio(dto.getBio())
                .bioSecondary(dto.getBioSecondary())
                .language(dto.getLanguage() != null ? dto.getLanguage() : "en")
                .yearsExperience(dto.getYearsExperience())
                .projectsCompleted(dto.getProjectsCompleted())
                .technologies(dto.getTechnologies())
                .certifications(dto.getCertifications())
                .build();

        AboutData saved = aboutRepository.save(about);
        log.info("About data saved for language: {}", saved.getLanguage());
        return saved;
    }
}
