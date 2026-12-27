require('dotenv').config({ path: '../.env' });
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function seed() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'ssn_portfolio',
  });

  try {
    console.log('⏳ Seeding database...');

    // Admin user
    const hashedPassword = await bcrypt.hash('Admin@SsN2025!', 12);
    await connection.query(
      `INSERT IGNORE INTO users (name, email, password, role)
       VALUES (?, ?, ?, 'admin')`,
      ['SsN Admin', 'admin@ssnportfolio.com', hashedPassword]
    );

    // Website settings
    await connection.query(
      `INSERT IGNORE INTO website_settings (id, site_title, tagline, availability_status)
       VALUES (1, 'SsN — Shiyka Sherifadine Nyuyfoni', 'Engineering software that scales and interfaces that feel effortless.', 1)`
    );

    // About record
    await connection.query(
      `INSERT IGNORE INTO about (id, full_name, professional_title)
       VALUES (1, 'Shiyka Sherifadine Nyuyfoni', 'Software Engineer')`
    );

    // Skill categories
    await connection.query(
      `INSERT IGNORE INTO skill_categories (id, name, display_order) VALUES
       (1, 'Frontend', 1),
       (2, 'Backend', 2),
       (3, 'Database', 3),
       (4, 'Tools & DevOps', 4)`
    );

    // Initial skills
    await connection.query(
      `INSERT IGNORE INTO skills (id, category_id, name, proficiency, display_order) VALUES
       (1, 1, 'React', 85, 1),
       (2, 1, 'JavaScript', 85, 2),
       (3, 1, 'HTML5', 90, 3),
       (4, 1, 'CSS3', 85, 4),
       (5, 1, 'Tailwind CSS', 80, 5),
       (6, 2, 'Node.js', 80, 1),
       (7, 2, 'Express', 80, 2),
       (8, 2, 'Python', 75, 3),
       (9, 3, 'MySQL', 80, 1),
       (10, 4, 'Git', 85, 1),
       (11, 4, 'GitHub', 85, 2),
       (12, 4, 'Linux', 70, 3)`
    );

    // Initial featured project
    await connection.query(
      `INSERT IGNORE INTO projects (id, title, slug, description, category, technologies, status, is_featured, is_published) VALUES
       (1, 'Unicorn Ride', 'unicorn-ride',
        'A car inventory management and marketing website to help car lovers find cars of their choice.',
        'Web Application',
        '["React", "Node.js", "Express", "MySQL", "Tailwind CSS"]',
        'in_progress', 1, 0)`
    );

    // Education seed data
    await connection.query(
      `INSERT IGNORE INTO education (id, qualification, display_order) VALUES
       (1, 'O Level', 1),
       (2, 'A Level', 2),
       (3, 'HND', 3)`
    );

    console.log('✅ Database seeded successfully.');
    console.log('📧 Admin email: admin@ssnportfolio.com');
    console.log('🔑 Admin password: Admin@SsN2025!');
    console.log('⚠️  Change the admin password after first login!');
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
  } finally {
    await connection.end();
  }
}

seed();
