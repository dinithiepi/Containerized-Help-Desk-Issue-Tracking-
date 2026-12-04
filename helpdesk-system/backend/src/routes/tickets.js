const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'uop-helpdesk-secret-key';

// Middleware — check token for protected routes
const requireAdmin = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token provided' });

    try {
        jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        res.status(401).json({ error: 'Invalid or expired token' });
    }
};

// PUBLIC - anyone can get tickets (students track theirs)
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM tickets ORDER BY created_at DESC'
        );
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUBLIC - students submit tickets
router.post('/', async (req, res) => {
    const { title, description, priority, submitted_by, student_id, category } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO tickets (title, description, priority, submitted_by, student_id, category)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [title, description, priority, submitted_by, student_id, category]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PROTECTED - only admin can update
router.patch('/:id', requireAdmin, async (req, res) => {
    const { status, priority } = req.body;
    try {
        const result = await pool.query(
            `UPDATE tickets SET
        status = COALESCE($1, status),
        priority = COALESCE($2, priority),
        updated_at = NOW()
       WHERE id = $3 RETURNING *`,
            [status || null, priority || null, req.params.id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PROTECTED - only admin can delete
router.delete('/:id', requireAdmin, async (req, res) => {
    try {
        await pool.query('DELETE FROM tickets WHERE id = $1', [req.params.id]);
        res.json({ message: 'Ticket deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;