<?php

class AboutController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    /**
     * GET /api/about?lang=en
     */
    public function get(string $lang): void {
        $stmt = $this->db->prepare(
            'SELECT id, title, bio, bio_secondary AS bioSecondary, language, years_experience AS yearsExperience, projects_completed AS projectsCompleted, technologies, certifications, created_at AS createdAt, updated_at AS updatedAt FROM about_data WHERE language = :lang ORDER BY updated_at DESC LIMIT 1'
        );
        $stmt->execute([':lang' => $lang]);
        $row = $stmt->fetch();

        if (!$row) {
            jsonResponse(['success' => false, 'message' => 'Not found'], 404);
        }

        $row['id']                = (int) $row['id'];
        $row['yearsExperience']   = $row['yearsExperience']   !== null ? (int) $row['yearsExperience']   : null;
        $row['projectsCompleted'] = $row['projectsCompleted'] !== null ? (int) $row['projectsCompleted'] : null;
        $row['technologies']      = $row['technologies']      !== null ? (int) $row['technologies']      : null;
        $row['certifications']    = $row['certifications']    !== null ? (int) $row['certifications']    : null;

        jsonResponse($row);
    }

    /**
     * POST /api/about
     */
    public function save(array $data): void {
        $errors = [];
        if (empty($data['title'])) $errors['title'] = 'Title is required';
        if (empty($data['bio']))   $errors['bio']   = 'Bio is required';

        if (!empty($errors)) {
            jsonResponse([
                'success'   => false,
                'message'   => 'Validation failed',
                'errors'    => $errors,
                'timestamp' => date('c'),
            ], 400);
        }

        $lang = $data['language'] ?? 'en';

        $stmt = $this->db->prepare(
            'INSERT INTO about_data (title, bio, bio_secondary, language, years_experience, projects_completed, technologies, certifications) VALUES (:title, :bio, :bioSec, :lang, :years, :projects, :tech, :certs)'
        );
        $stmt->execute([
            ':title'    => $data['title'],
            ':bio'      => $data['bio'],
            ':bioSec'   => $data['bioSecondary'] ?? null,
            ':lang'     => $lang,
            ':years'    => $data['yearsExperience'] ?? null,
            ':projects' => $data['projectsCompleted'] ?? null,
            ':tech'     => $data['technologies'] ?? null,
            ':certs'    => $data['certifications'] ?? null,
        ]);

        $id = (int) $this->db->lastInsertId();

        jsonResponse([
            'success' => true,
            'message' => 'About data saved successfully',
            'id'      => $id,
        ], 201);
    }
}
