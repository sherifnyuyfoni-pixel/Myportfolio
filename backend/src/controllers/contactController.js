const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

// Public: submit contact message
async function submitMessage(req, res) {
  const { full_name, email, subject, message } = req.body;

  if (!full_name || !email || !message) {
    return error(res, 'Name, email, and message are required.', 400);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return error(res, 'Please provide a valid email address.', 400);
  }

  try {
    await pool.query(
      'INSERT INTO contact_messages (full_name, email, subject, message) VALUES (?, ?, ?, ?)',
      [full_name, email, subject, message]
    );
    return success(res, null, 'Message sent successfully. Thank you!', 201);
  } catch (err) {
    console.error('Submit message error:', err.message);
    return error(res, 'Failed to send message.');
  }
}

// Admin: get all messages
async function getMessages(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return success(res, rows);
  } catch (err) {
    return error(res, 'Failed to fetch messages.');
  }
}

// Admin: mark as read / unread
async function toggleRead(req, res) {
  const { id } = req.params;
  const { is_read } = req.body;

  try {
    await pool.query('UPDATE contact_messages SET is_read = ? WHERE id = ?', [is_read ? 1 : 0, id]);
    return success(res, null, `Message marked as ${is_read ? 'read' : 'unread'}.`);
  } catch (err) {
    return error(res, 'Failed to update message.');
  }
}

// Admin: delete message
async function deleteMessage(req, res) {
  try {
    await pool.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    return success(res, null, 'Message deleted.');
  } catch (err) {
    return error(res, 'Failed to delete message.');
  }
}

module.exports = { submitMessage, getMessages, toggleRead, deleteMessage };
