const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

async function getEducation(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM education ORDER BY display_order ASC, start_date DESC');
    return success(res, rows);
  } catch (err) {
    return error(res, 'Failed to fetch education.');
  }
}

async function createEducation(req, res) {
  const { institution, qualification, field_of_study, start_date, end_date, is_current, description, display_order } = req.body;

  if (!qualification) return error(res, 'Qualification is required.', 400);

  try {
    const [result] = await pool.query(
      `INSERT INTO education (institution, qualification, field_of_study, start_date, end_date, is_current, description, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [institution, qualification, field_of_study, start_date, end_date, is_current ? 1 : 0, description, display_order || 0]
    );
    return success(res, { id: result.insertId }, 'Education created.', 201);
  } catch (err) {
    return error(res, 'Failed to create education entry.');
  }
}

async function updateEducation(req, res) {
  const { id } = req.params;
  const { institution, qualification, field_of_study, start_date, end_date, is_current, description, display_order } = req.body;

  try {
    await pool.query(
      `UPDATE education SET institution=?, qualification=?, field_of_study=?, start_date=?, end_date=?, is_current=?, description=?, display_order=?, updated_at=NOW()
       WHERE id=?`,
      [institution, qualification, field_of_study, start_date, end_date, is_current ? 1 : 0, description, display_order, id]
    );
    return success(res, null, 'Education updated.');
  } catch (err) {
    return error(res, 'Failed to update education entry.');
  }
}

async function deleteEducation(req, res) {
  try {
    await pool.query('DELETE FROM education WHERE id = ?', [req.params.id]);
    return success(res, null, 'Education entry deleted.');
  } catch (err) {
    return error(res, 'Failed to delete education entry.');
  }
}

module.exports = { getEducation, createEducation, updateEducation, deleteEducation };
