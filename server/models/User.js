// feito

export default (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    nome: DataTypes.STRING, // Nome do usuário
    email: { 
      type: DataTypes.STRING,
      unique: true // Garante que o e-mail não se repita
    },
    senha: DataTypes.STRING, // Senha que será criptografada
  });

  User.beforeSave(async (user) => {
    if (user.changed('senha')) {
      const bcrypt = require('bcrypt');
      user.senha = await bcrypt.hash(user.senha, 10);
    }
  });

  return User;
};
