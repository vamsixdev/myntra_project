import dotenv from 'dotenv';


dotenv.config();

const PORT = process.env.PORT || 5000;

console.log('Starting server on PORT:', PORT);

const startServer = async () => {
  try {
    const appModule = await import('./app.js');
    const dbModule = await import('./connections.js');
    
    const app = appModule.default;
    const db = dbModule.default;
    
    console.log('App and db loaded');

    db.getConnection((err, connection) => {
      if (err) {
        console.error('Database connection failed:', err);
      } else {
        console.log('Database connected successfully');
        connection.release();
      }
    });

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
    
    server.on('error', (err) => {
      console.error('Server error:', err);
    });
    
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();