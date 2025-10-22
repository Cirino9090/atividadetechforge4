const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const userModel = require('./models/UserModel');
const path = require('path');

const app = express();


app.use(cors()); 
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    
    if (!username || !email || !password) {
      return res.status(400).json({ error: "Todos os campos são obrigatórios." });
    }

    
    const existingUser = userModel.findByUsername(username);
    if (existingUser) {
      return res.status(400).json({ error: "Este nome de usuário já está em uso." });
    }

    // Cria o hash da senha (bcrypt)
    const passwordHash = await bcrypt.hash(password, 10);

    
    const created = await userModel.addUser({
      username,
      email,
      passwordHash
    });

    // Remove o hash da resposta
    const { passwordHash: _, ...publicUser } = created;

    
    res.status(201).json({
      message: "Usuário cadastrado com sucesso",
      user: publicUser
    });

  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({ error: "Erro interno no servidor." });
  }
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));