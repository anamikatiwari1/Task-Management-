const pool = require("../config/db");

const Task = {
  async findAllByUser(userId) {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
    return result.rows;
  },

  async findByIdAndUser(id, userId) {
    const result = await pool.query(
      "SELECT * FROM tasks WHERE id = $1 AND user_id = $2",
      [id, userId]
    );
    return result.rows[0];
  },

  async create({ userId, title, description, priority, dueDate }) {
    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description, priority, due_date)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, title, description || null, priority || "Medium", dueDate || null]
    );
    return result.rows[0];
  },

  async updateById(id, userId, fields) {
    const { title, description, priority, status, dueDate } = fields;
    const result = await pool.query(
      `UPDATE tasks SET
         title = COALESCE($1, title),
         description = COALESCE($2, description),
         priority = COALESCE($3, priority),
         status = COALESCE($4, status),
         due_date = COALESCE($5, due_date)
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [title, description, priority, status, dueDate, id, userId]
    );
    return result.rows[0];
  },

  async deleteById(id, userId) {
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, userId]
    );
    return result.rows[0];
  },
};

module.exports = Task;
