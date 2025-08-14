import app from './app';
import { db } from './config/db';





db.connect(err => {
  if (err) {
    console.error('❌ DB Error:', err.message);
  } else {
    console.log('✅ Connected to MySQL');
    app.listen(4000, () => {
      console.log(`🚀 Server is running on http://localhost:4000`);
    });
  }
});
