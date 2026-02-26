<?php

class FeedbackController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    /**
     * POST /api/feedback
     */
    public function submit(array $data): void {
        $errors = [];
        if (empty($data['name']))    $errors['name']    = 'Name is required';
        if (empty($data['email']))   $errors['email']   = 'Email is required';
        elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL))
            $errors['email'] = 'Invalid email format';
        if (empty($data['message'])) $errors['message'] = 'Message is required';

        if (!empty($errors)) {
            jsonResponse([
                'success'   => false,
                'message'   => 'Validation failed',
                'errors'    => $errors,
                'timestamp' => date('c'),
            ], 400);
        }

        $type = $data['type'] ?? 'general';

        $stmt = $this->db->prepare(
            'INSERT INTO feedback (name, email, type, message) VALUES (:name, :email, :type, :message)'
        );
        $stmt->execute([
            ':name'    => $data['name'],
            ':email'   => $data['email'],
            ':type'    => $type,
            ':message' => $data['message'],
        ]);

        $id = (int) $this->db->lastInsertId();

        // Log interaction
        $log = $this->db->prepare(
            'INSERT INTO interaction_logs (action_type, details, feedback_id) VALUES (:action, :details, :fid)'
        );
        $log->execute([
            ':action'  => 'FEEDBACK_SUBMITTED',
            ':details' => 'Feedback (' . $type . ') from ' . $data['name'],
            ':fid'     => $id,
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'Feedback submitted successfully',
            'id'      => $id,
        ], 201);
    }

    /**
     * GET /api/feedback
     */
    public function getAll(): void {
        $stmt = $this->db->query('SELECT id, name, email, type, message, is_reviewed AS isReviewed, created_at AS createdAt FROM feedback ORDER BY created_at DESC');
        $rows = $stmt->fetchAll();

        foreach ($rows as &$row) {
            $row['id']         = (int) $row['id'];
            $row['isReviewed'] = (bool) $row['isReviewed'];
        }

        jsonResponse($rows);
    }

    /**
     * GET /api/feedback/unreviewed
     */
    public function getUnreviewed(): void {
        $stmt = $this->db->query('SELECT id, name, email, type, message, is_reviewed AS isReviewed, created_at AS createdAt FROM feedback WHERE is_reviewed = 0 ORDER BY created_at DESC');
        $rows = $stmt->fetchAll();

        foreach ($rows as &$row) {
            $row['id']         = (int) $row['id'];
            $row['isReviewed'] = (bool) $row['isReviewed'];
        }

        jsonResponse($rows);
    }

    /**
     * PATCH /api/feedback/{id}/review
     */
    public function markAsReviewed(int $id): void {
        $stmt = $this->db->prepare('UPDATE feedback SET is_reviewed = 1 WHERE id = :id');
        $stmt->execute([':id' => $id]);

        jsonResponse(['success' => true, 'message' => 'Marked as reviewed']);
    }
}
