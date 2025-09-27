const app = require('./app'); // Asegúrate de tener src/app.js
const sequelize = require('./config/database'); // Asegúrate de tener src/config/database.js

const port = process.env.PORT || 3000;

// Función autoejecutable para conectar BD y arrancar servidor
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ BD conectada');
    app.listen(port, () => console.log(`🚀 Servidor en puerto ${port}`));
  } catch (err) {
    console.error('❌ Error BD:', err.message);
  }
})();
