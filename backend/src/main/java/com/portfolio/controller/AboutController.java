package com.portfolio.controller;

import com.portfolio.dto.AboutDTO;
import com.portfolio.model.AboutData;
import com.portfolio.service.AboutService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/about")
@RequiredArgsConstructor
public class AboutController {

    private final AboutService aboutService;

    @GetMapping
    public ResponseEntity<?> getAbout(@RequestParam(defaultValue = "en") String lang) {
        Optional<AboutData> about = aboutService.getAbout(lang);
        return about.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> saveAbout(@Valid @RequestBody AboutDTO dto) {
        AboutData saved = aboutService.saveAbout(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "success", true,
                "message", "About data saved successfully",
                "id", saved.getId()
        ));
    }
}
