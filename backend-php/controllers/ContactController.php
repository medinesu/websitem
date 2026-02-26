<?php

class ContactController {
    private PDO $db;

    public function __construct(PDO $db) {
        $this->db = $db;
    }

    /**
     * POST /api/contact
     */
    public function submit(array $data): void {
        // Validation
        $errors = [];
        if (empty($data['name']))    $errors['name']    = 'Name is required';
        if (empty($data['email']))   $errors['email']   = 'Email is required';
        elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL))
            $errors['email'] = 'Invalid email format';
        if (empty($data['subject'])) $errors['subject'] = 'Subject is required';
        if (empty($data['message'])) $errors['message'] = 'Message is required';

        if (!empty($errors)) {
            jsonResponse([
                'success'   => false,
                'message'   => 'Validation failed',
                'errors'    => $errors,
                'timestamp' => date('c'),
            ], 400);
        }

        // Save as message (same as Java ContactService)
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
            ':action'  => 'CONTACT_FORM',
            ':details' => 'Contact form from ' . $data['name'],
            ':mid'     => $id,
        ]);

        jsonResponse([
            'success' => true,
            'message' => 'Contact form submitted successfully',
            'id'      => $id,
        ], 201);
    }
}
