const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

async function getSkills(req, res) {
  try {
    const [categories] = await pool.query('SELECT * FROM skill_categories ORDER BY display_order ASC');
    const [skills] = await pool.query('SELECT * FROM skills ORDER BY category_id, display_order ASC');

    const result = categories.map((cat) => ({
      ...cat,
      skills: skills.filter((s) => s.category_id === cat.id),
    }));

    return success(res, result);
  } catch (err) {
    return error(res, 'Failed to fetch skills.');
  }
}

async function createSkill(req, res) {
  const { category_id, name, proficiency, icon, description, display_order } = req.body;
  if (!name) return error(res, 'Skill name is required.', 400);

  try {
    const [result] = await pool.query(
      'INSERT INTO skills (category_id, name, proficiency, icon, description, display_order) VALUES (?, ?, ?, ?, ?, ?)',
      [category_id, name, proficiency || 80, icon, description, display_order || 0]
    );
    return success(res, { id: result.insertId }, 'Skill created.', 201);
  } catch (err) {
    return error(res, 'Failed to create skill.');
  }
}

async function updateSkill(req, res) {
  const { id } = req.params;
  const { category_id, name, proficiency, icon, description, display_order } = req.body;

  try {
    await pool.query(
      'UPDATE skills SET category_id=?, name=?, proficiency=?, icon=?, description=?, display_order=? WHERE id=?',
      [category_id, name, proficiency, icon, description, display_order, id]
    );
    return success(res, null, 'Skill updated.');
  } catch (err) {
    return error(res, 'Failed to update skill.');
  }
}

async function deleteSkill(req, res) {
  try {
    await pool.query('DELETE FROM skills WHERE id = ?', [req.params.id]);
    return success(res, null, 'Skill deleted.');
  } catch (err) {
    return error(res, 'Failed to delete skill.');
  }
}

async function createCategory(req, res) {
  const { name, display_order } = req.body;
  if (!name) return error(res, 'Category name is required.', 400);

  try {
    const [result] = await pool.query(
      'INSERT INTO skill_categories (name, display_order) VALUES (?, ?)',
      [name, display_order || 0]
    );
    return success(res, { id: result.insertId }, 'Category created.', 201);
  } catch (err) {
    return error(res, 'Failed to create category.');
  }
}

async function deleteCategory(req, res) {
  try {
    await pool.query('DELETE FROM skill_categories WHERE id = ?', [req.params.id]);
    return success(res, null, 'Category deleted.');
  } catch (err) {
    return error(res, 'Failed to delete category.');
  }
}

module.exports = { getSkills, createSkill, updateSkill, deleteSkill, createCategory, deleteCategory };
