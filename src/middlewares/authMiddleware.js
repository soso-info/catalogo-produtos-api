const jwt = require('jsonwebtoken');

// Middleware que protege as rotas — verifica se o usuário está logado
const protect = (req, res, next) => {
  
  // Pega o token do cabeçalho da requisição
  const authHeader = req.headers.authorization;

  // Se não veio token, bloqueia o acesso
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
  }

  try {
    // Remove o "Bearer " e verifica se o token é válido
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Salva os dados do usuário na requisição e segue para a rota
    req.user = decoded;
    next();

  } catch (error) {
    res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
};

module.exports = protect;