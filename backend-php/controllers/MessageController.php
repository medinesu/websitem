<?php

class MessageController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    /**
     * POST /api/messages
     */
    public function create(array $data): void {
        // Validation
        $errors = [];
        if (empty($data['name']))    $errors['name']    = 'Name is required';
        if (empty($data['email']))   $errors['email']   = 'Email is required';
        elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL))
            $errors['email'] = 'Invalid email format';
        if (empty($data['subject'])) $errors['subject'] = 'Subject is required';
        if (empty($data['message'])) $errors['message'] = 'Message content is required';

        if (!empty($errors)) {
            jsonResponse([
                'success'   => false,
                'message'   => 'Validation failed',
                'errors'    => $errors,
                'timestamp' => date('c'),
            ], 400);
        }

        // Insert message
        $stmt = $this->db->prepare(
            'INSERT INTO messages (name, email, subject, content) VALUES (:name, :email, :subject, :content)'
        );
        $stmt->execute([
            ':name'    => $data['name'],
            ':email'   => $data['email'],
            ':subject' => $data['subject'],
            ':content' => $data['message'],
        ]);

        $id = (int) $this->db->lastInsertId();

        // Log interaction
        $log = $this->db->prepare(
            'INSERT INTO interaction_logs (action_type, details, message_id) VALUES (:action, :details, :mid)'
        );
        $log->execute([
            ':action'  => 'MESSAGE_SENT',
            ':details' => 'Message from ' . $data['name'] . ': ' . $data['subject'],
            ':mid'     => $id,
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'Message sent successfully',
            'id'      => $id,
        ], 201);
    }

    /**
     * GET /api/messages
     */
    public function getAll(): void {
        $stmt = $this->db->query('SELECT id, name, email, subject, content, is_read AS isRead, created_at AS createdAt FROM messages ORDER BY created_at DESC');
        $rows = $stmt->fetchAll();

        // Cast types
        foreach ($rows as &$row) {
            $row['id']     = (int) $row['id'];
            $row['isRead'] = (bool) $row['isRead'];
        }

        jsonResponse($rows);
    }

    /**
     * GET /api/messages/unread
     */
    public function getUnread(): void {
        $stmt = $this->db->query('SELECT id, name, email, subject, content, is_read AS isRead, created_at AS createdAt FROM messages WHERE is_read = 0 ORDER BY created_at DESC');
        $rows = $stmt->fetchAll();

        foreach ($rows as &$row) {
            $row['id']     = (int) $row['id'];
            $row['isRead'] = (bool) $row['isRead'];
        }

        jsonResponse($rows);
    }

    /**
     * PATCH /api/messages/{id}/read
     */
    public function markAsRead(int $id): void {
        $stmt = $this->db->prepare('UPDATE messages SET is_read = 1 WHERE id = :id');
        $stmt->execute([':id' => $id]);

        jsonResponse(['success' => true, 'message' => 'Marked as read']);
    }
}
