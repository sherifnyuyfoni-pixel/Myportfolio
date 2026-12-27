const { pool } = require('../config/db');
const { success, error } = require('../utils/response');

async function getSettings(req, res) {
  try {
    const [rows] = await pool.query('SELECT * FROM website_settings WHERE id = 1');
    return success(res, rows[0] || {});
  } catch (err) {
    return error(res, 'Failed to fetch settings.');
  }
}

async function updateSettings(req, res) {
  const { site_title, tagline, email, phone, github_url, linkedin_url, twitter_url, availability_status, footer_text, meta_description } = req.body;

  try {
    await pool.query(
      `INSERT INTO website_settings (id, site_title, tagline, email, phone, github_url, linkedin_url, twitter_url, availability_status, footer_text, meta_description)
       VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         site_title=VALUES(site_title), tagline=VALUES(tagline), email=VALUES(email), phone=VALUES(phone),
         github_url=VALUES(github_url), linkedin_url=VALUES(linkedin_url), twitter_url=VALUES(twitter_url),
         availability_status=VALUES(availability_status), footer_text=VALUES(footer_text), meta_description=VALUES(meta_description)`,
      [site_title, tagline, email, phone, github_url, linkedin_url, twitter_url, availability_status ? 1 : 0, footer_text, meta_description]
    );
    return success(res, null, 'Settings updated.');
  } catch (err) {
    console.error('Update settings error:', err.message);
    return error(res, 'Failed to update settings.');
  }
}

async function getDashboardStats(req, res) {
  try {
    const [[{ total_projects }]] = await pool.query('SELECT COUNT(*) AS total_projects FROM projects');
    const [[{ published_projects }]] = await pool.query('SELECT COUNT(*) AS published_projects FROM projects WHERE is_published = 1');
    const [[{ draft_projects }]] = await pool.query('SELECT COUNT(*) AS draft_projects FROM projects WHERE is_published = 0');
    const [[{ total_skills }]] = await pool.query('SELECT COUNT(*) AS total_skills FROM skills');
    const [[{ total_messages }]] = await pool.query('SELECT COUNT(*) AS total_messages FROM contact_messages');
    const [[{ unread_messages }]] = await pool.query('SELECT COUNT(*) AS unread_messages FROM contact_messages WHERE is_read = 0');

    const [recent_activities] = await pool.query(
      'SELECT * FROM activities ORDER BY created_at DESC LIMIT 10'
    );

    return success(res, {
      total_projects,
      published_projects,
      draft_projects,
      total_skills,
      total_messages,
      unread_messages,
      recent_activities,
    });
  } catch (err) {
    console.error('Dashboard stats error:', err.message);
    return error(res, 'Failed to fetch dashboard stats.');
  }
}

module.exports = { getSettings, updateSettings, getDashboardStats };
