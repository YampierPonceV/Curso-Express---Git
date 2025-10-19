const pool = require("../conf/db");

const UserModel = {
  async findByEmail(email) {
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [
      email,
    ]);
    return result.rows[0];
  },

  async createUser({ nombre, email, password_hash, rol }) {
    const result = await pool.query(
      `INSERT INTO usuarios (nombre, email, password_hash, rol)
       VALUES ($1, $2, $3, $4) RETURNING id, nombre, email, rol`,
      [nombre, email, password_hash, rol || "vendedor"]
    );
    return result.rows[0];
  },
};

module.exports = UserModel;
