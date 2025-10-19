const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const UserModel = require("../models/userModel");

const authController = {
  async register(req, res) {
    try {
      const { nombre, email, password } = req.body;
      const userExists = await UserModel.findByEmail(email);

      if (userExists)
        return res.status(400).json({ error: "El correo ya está registrado" });

      const password_hash = await bcrypt.hash(password, 10);
      const newUser = await UserModel.createUser({
        nombre,
        email,
        password_hash,
      });

      res.status(201).json({ message: "Usuario creado", user: newUser });
    } catch (err) {
      res.status(500).json({ error: "Error al registrar usuario" });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await UserModel.findByEmail(email);

      //console.log("Usuario encontrado:", user); // 👈 Añade esto

      if (!user)
        return res.status(404).json({ error: "Usuario no encontrado" });

      const validPassword = await bcrypt.compare(password, user.password_hash);
      if (!validPassword)
        return res.status(401).json({ error: "Contraseña incorrecta" });

      const token = jwt.sign(
        { id: user.id, email: user.email, rol: user.rol },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );

      res.json({ message: "Login exitoso", token });
    } catch (err) {
      console.error("Error login:", err); // 👈 esto mostrará el error exacto
      res.status(500).json({ error: "Error al iniciar sesión" });
    }
  },
};

module.exports = authController;
