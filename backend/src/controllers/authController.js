const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return error(res, 'Email and password are required.', 400);
  }

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);

    if (rows.length === 0) {
      return error(res, 'Invalid credentials.', 401);
    }

    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return error(res, 'Invalid credentials.', 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return success(res, { token, user: { id: user.id, name: user.name, email: user.email } }, 'Login successful.');
  } catch (err) {
    console.error('Login error:', err.message);
    return error(res, 'Server error during login.');
  }
}

async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return error(res, 'Current and new password are required.', 400);
  }

  if (newPassword.length < 8) {
    return error(res, 'New password must be at least 8 characters.', 400);
  }

  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.user.id]);
    const user = rows[0];

    const passwordMatch = await bcrypt.compare(currentPassword, user.password);
    if (!passwordMatch) {
      return error(res, 'Current password is incorrect.', 401);
    }

    const hashed = await bcrypt.hash(newPassword, 12);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashed, req.user.id]);

    return success(res, null, 'Password updated successfully.');
  } catch (err) {
    console.error('Change password error:', err.message);
    return error(res, 'Server error while updating password.');
  }
}

module.exports = { login, changePassword };
