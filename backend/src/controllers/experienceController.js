const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

async function getExperiences(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM experiences ORDER BY display_order ASC, start_date DESC');
    return success(res, rows);
  } catch (err) {
    return error(res, 'Failed to fetch experiences.');
  }
}

async function createExperience(req, res) {
  const { organization, job_title, start_date, end_date, is_current, responsibilities, achievements, description, display_order } = req.body;

  if (!organization || !job_title) return error(res, 'Organization and job title are required.', 400);

  try {
    const [result] = await pool.query(
      `INSERT INTO experiences (organization, job_title, start_date, end_date, is_current, responsibilities, achievements, description, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [organization, job_title, start_date, end_date, is_current ? 1 : 0, responsibilities, achievements, description, display_order || 0]
    );
    return success(res, { id: result.insertId }, 'Experience created.', 201);
  } catch (err) {
    return error(res, 'Failed to create experience.');
  }
}

async function updateExperience(req, res) {
  const { id } = req.params;
  const { organization, job_title, start_date, end_date, is_current, responsibilities, achievements, description, display_order } = req.body;

  try {
    await pool.query(
      `UPDATE experiences SET organization=?, job_title=?, start_date=?, end_date=?, is_current=?, responsibilities=?, achievements=?, description=?, display_order=?, updated_at=NOW()
       WHERE id=?`,
      [organization, job_title, start_date, end_date, is_current ? 1 : 0, responsibilities, achievements, description, display_order, id]
    );
    return success(res, null, 'Experience updated.');
  } catch (err) {
    return error(res, 'Failed to update experience.');
  }
}

async function deleteExperience(req, res) {
  try {
    await pool.query('DELETE FROM experiences WHERE id = ?', [req.params.id]);
    return success(res, null, 'Experience deleted.');
  } catch (err) {
    return error(res, 'Failed to delete experience.');
  }
}

module.exports = { getExperiences, createExperience, updateExperience, deleteExperience };
