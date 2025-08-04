const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware de logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Conectar ao MongoDB
const connectDB = async () => {
    try {
        // Se não houver MONGODB_URI, usar banco local
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/financas-pessoais';
        
        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log('✅ Conectado ao MongoDB');
    } catch (error) {
        console.error('❌ Erro ao conectar ao MongoDB:', error.message);
        
        // Se falhar, continuar sem MongoDB (modo desenvolvimento)
        console.log('⚠️  Continuando sem MongoDB - dados serão temporários');
    }
};

// Importar rotas
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const categoryRoutes = require('./routes/categories');
const transactionRoutes = require('./routes/transactions');
const goalsRoutes = require('./routes/goals');
const insightsRoutes = require('./routes/insights');

// Usar rotas
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/insights', insightsRoutes);

// Rota de teste
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Servidor de Finanças Pessoais rodando!',
        timestamp: new Date().toISOString(),
        mongodb: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado'
    });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error('❌ Erro no servidor:', err.stack);
    res.status(500).json({ 
        error: 'Erro interno do servidor',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Algo deu errado!'
    });
});

// Middleware para rotas não encontradas
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Rota não encontrada',
        path: req.originalUrl 
    });
});

// Inicializar servidor
const startServer = async () => {
    await connectDB();
    
    app.listen(PORT, () => {
        console.log(`🚀 Servidor rodando na porta ${PORT}`);
        console.log(`📱 Frontend esperado em: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
        console.log(`🌐 API disponível em: http://localhost:${PORT}/api`);
        console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
    });
};

// Tratamento de sinais para encerramento gracioso
process.on('SIGTERM', () => {
    console.log('⏳ Recebido SIGTERM. Encerrando servidor...');
    mongoose.connection.close();
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('⏳ Recebido SIGINT. Encerrando servidor...');
    mongoose.connection.close();
    process.exit(0);
});

startServer().catch(console.error);

module.exports = app;