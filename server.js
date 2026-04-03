import app from './app.js';
import connectToDatabase from './config/db.js';
import swaggerDocs from './swagger.js';

const port = process.env.PORT || 3000;

connectToDatabase().then(() => {
  try {
    app.listen(port, () => {
      console.log(`Server connected to http://localhost:${port}`);
    });
    swaggerDocs(app, port);
  } catch (error) {
    console.error('Cannot connect to the server');
  }
});
