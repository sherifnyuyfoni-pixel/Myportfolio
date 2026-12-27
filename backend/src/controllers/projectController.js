const { pool } = require('../config/db');
const { success, error } = require('../utils/response');
const { generateSlug } = require('../utils/slug');
const path = require('path');
const fs = require('fs');

// Public: get all published projects
async function getPublishedProjects(req, res) {
  try {
    const [projects] = await pool.query(
      `SELECT id, title, slug, description, category, thumbnail, technologies, features, role, live_url, github_url, status, is_featured
       FROM projects WHERE is_published = 1 ORDER BY is_featured DESC, created_at DESC`
    );
    return success(res, projects);
  } catch (err) {
    console.error('Get projects error:', err.message);
    return error(res, 'Failed to fetch projects.');
  }
}

// Public: get single project by slug
async function getProjectBySlug(req, res) {
  try {
    const [projects] = await pool.query(
      'SELECT * FROM projects WHERE slug = ? AND is_published = 1',
      [req.params.slug]
    );

    if (projects.length === 0) return error(res, 'Project not found.', 404);

    const project = projects[0];
    const [images] = await pool.query(
      'SELECT * FROM project_images WHERE project_id = ? ORDER BY display_order ASC',
      [project.id]
    );

    return success(res, { ...project, images });
  } catch (err) {
    console.error('Get project error:', err.message);
    return error(res, 'Failed to fetch project.');
  }
}

// Admin: get all projects
async function getAllProjects(req, res) {
  try {
    const [projects] = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
    return success(res, projects);
  } catch (err) {
    return error(res, 'Failed to fetch projects.');
  }
}

// Admin: create project
async function createProject(req, res) {
  const { title, description, category, technologies, features, role, live_url, github_url, status, is_featured, is_published } = req.body;

  if (!title) return error(res, 'Project title is required.', 400);

  try {
    const slug = generateSlug(title);
    const thumbnail = req.file ? req.file.filename : null;

    const [result] = await pool.query(
      `INSERT INTO projects (title, slug, description, category, thumbnail, technologies, features, role, live_url, github_url, status, is_featured, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title, slug, description, category, thumbnail,
        JSON.stringify(technologies || []),
        JSON.stringify(features || []),
        role, live_url, github_url,
        status || 'in_progress',
        is_featured ? 1 : 0,
        is_published ? 1 : 0,
      ]
    );

    return success(res, { id: result.insertId, slug }, 'Project created successfully.', 201);
  } catch (err) {
    console.error('Create project error:', err.message);
    return error(res, 'Failed to create project.');
  }
}

// Admin: update project
async function updateProject(req, res) {
  const { id } = req.params;
  const { title, description, category, technologies, features, role, live_url, github_url, status, is_featured, is_published } = req.body;

  try {
    const [existing] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    if (existing.length === 0) return error(res, 'Project not found.', 404);

    const thumbnail = req.file ? req.file.filename : existing[0].thumbnail;
    const slug = title ? generateSlug(title) : existing[0].slug;

    await pool.query(
      `UPDATE projects SET title=?, slug=?, description=?, category=?, thumbnail=?, technologies=?, features=?, role=?, live_url=?, github_url=?, status=?, is_featured=?, is_published=?, updated_at=NOW()
       WHERE id=?`,
      [
        title || existing[0].title,
        slug, description, category, thumbnail,
        JSON.stringify(technologies || []),
        JSON.stringify(features || []),
        role, live_url, github_url,
        status || existing[0].status,
        is_featured ? 1 : 0,
        is_published ? 1 : 0,
        id,
      ]
    );

    return success(res, null, 'Project updated successfully.');
  } catch (err) {
    console.error('Update project error:', err.message);
    return error(res, 'Failed to update project.');
  }
}

// Admin: delete project
async function deleteProject(req, res) {
  const { id } = req.params;

  try {
    const [existing] = await pool.query('SELECT * FROM projects WHERE id = ?', [id]);
    if (existing.length === 0) return error(res, 'Project not found.', 404);

    // Remove thumbnail file if present
    if (existing[0].thumbnail) {
      const filePath = path.join(__dirname, '../../uploads/projects', existing[0].thumbnail);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await pool.query('DELETE FROM projects WHERE id = ?', [id]);
    return success(res, null, 'Project deleted successfully.');
  } catch (err) {
    console.error('Delete project error:', err.message);
    return error(res, 'Failed to delete project.');
  }
}

// Admin: add screenshot to project
async function addProjectImage(req, res) {
  const { project_id, caption, display_order } = req.body;

  if (!req.file) return error(res, 'Image file is required.', 400);

  try {
    await pool.query(
      'INSERT INTO project_images (project_id, image_path, caption, display_order) VALUES (?, ?, ?, ?)',
      [project_id, req.file.filename, caption, display_order || 0]
    );
    return success(res, null, 'Image added successfully.', 201);
  } catch (err) {
    console.error('Add image error:', err.message);
    return error(res, 'Failed to add image.');
  }
}

// Admin: delete project image
async function deleteProjectImage(req, res) {
  const { id } = req.params;

  try {
    const [rows] = await pool.query('SELECT * FROM project_images WHERE id = ?', [id]);
    if (rows.length === 0) return error(res, 'Image not found.', 404);

    const filePath = path.join(__dirname, '../../uploads/projects', rows[0].image_path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await pool.query('DELETE FROM project_images WHERE id = ?', [id]);
    return success(res, null, 'Image deleted.');
  } catch (err) {
    return error(res, 'Failed to delete image.');
  }
}

module.exports = { getPublishedProjects, getProjectBySlug, getAllProjects, createProject, updateProject, deleteProject, addProjectImage, deleteProjectImage };
