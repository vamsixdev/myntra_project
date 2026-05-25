import app from './app.js';
import dotenv from 'dotenv';


dotenv.config();


process.on('unhandledexception', (err, promise) =>{
   console.error('unhandled execption at', promise, 'reason:', err);
})

process.off('uncaughtexception', (err) => {
   
      console.log('hit an error', err);
   
});

