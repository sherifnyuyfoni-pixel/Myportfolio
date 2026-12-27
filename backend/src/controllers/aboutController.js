const { pool } = require('../config/db');
const { success, error } = require('../utils/response');
const path = require('path');
const fs = require('fs');

async function getAbout(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM about WHERE id = 1');
    return success(res, rows[0] || {});
  } catch (err) {
    return error(res, 'Failed to fetch about data.');
  }
}

async function updateAbout(req, res) {
  const { full_name, professional_title, bio, career_objectives } = req.body;

  try {
    const [existing] = await pool.query('SELECT * FROM about WHERE id = 1');
    const profile_image = req.file ? req.file.filename : (existing[0]?.profile_image || null);

    await pool.query(
      `INSERT INTO about (id, full_name, professional_title, bio, career_objectives, profile_image)
       VALUES (1, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE full_name=VALUES(full_name), professional_title=VALUES(professional_title),
       bio=VALUES(bio), career_objectives=VALUES(career_objectives), profile_image=VALUES(profile_image)`,
      [full_name, professional_title, bio, career_objectives, profile_image]
    );

    return success(res, null, 'About section updated.');
  } catch (err) {
    console.error('Update about error:', err.message);
    return error(res, 'Failed to update about section.');
  }
}

async function uploadCV(req, res) {
  if (!req.file) return error(res, 'CV file is required.', 400);

  try {
    const [existing] = await pool.query('SELECT cv_file FROM about WHERE id = 1');

    // Remove old CV file
    if (existing[0]?.cv_file) {
      const oldPath = path.join(__dirname, '../../uploads/cv', existing[0].cv_file);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    await pool.query('UPDATE about SET cv_file = ? WHERE id = 1', [req.file.filename]);
    return success(res, { filename: req.file.filename }, 'CV uploaded successfully.');
  } catch (err) {
    return error(res, 'Failed to upload CV.');
  }
}

async function deleteCV(req, res) {
  try {
    const [rows] = await pool.query('SELECT cv_file FROM about WHERE id = 1');

    if (rows[0]?.cv_file) {
      const filePath = path.join(__dirname, '../../uploads/cv', rows[0].cv_file);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      await pool.query('UPDATE about SET cv_file = NULL WHERE id = 1');
    }

    return success(res, null, 'CV removed.');
  } catch (err) {
    return error(res, 'Failed to delete CV.');
  }
}

module.exports = { getAbout, updateAbout, uploadCV, deleteCV };
