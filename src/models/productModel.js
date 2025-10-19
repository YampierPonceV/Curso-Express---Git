const pool = require("../conf/db");

const ProductModel = {
  async getAll() {
    const result = await pool.query("SELECT * FROM products");
    return result.rows;
  },
};

module.exports = ProductModel;
