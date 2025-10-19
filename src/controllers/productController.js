const productModel = require("../models/productModel");

const ProductController = {
  async getAll(req, res) {
    try {
      const products = await productModel.getAll();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Error al obtener los productos" });
    }
  },
};

module.exports = ProductController;
