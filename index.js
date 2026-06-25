// import express from 'express';
// import cors from 'cors';
// import connectDB from './db.js'; // ייבוא פונקציית החיבור למסד הנתונים
// import urlRoutes from './routes/url.js'; // ייבוא ראוטר ה-URL

// const app = express();
// const PORT = 3000; // הגדרה אחת של הפורט

// // חיבור למסד הנתונים
// connectDB();

// // מידלוורים
// app.use(cors());
// app.use(express.json());

// console.log('URL Routes Stack:', urlRoutes.stack);
// // קישור הראוטים
// app.use('/api/url', urlRoutes);

// app.get('/', (req, res) => {
//     res.send('Hello World! Connected to MongoDB!');
// });

// // הפעלת השרת - רק פעם אחת בסוף
// app.listen(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });


import express from 'express';
import cors from 'cors';
import connectDB from './db.js';
import urlRoutes from './routes/url.js';

const app = express();
const PORT = 3000;

connectDB();
app.use(cors());
app.use(express.json()); // <-- המיקום החשוב של המידלוור

//app.use('/api/url', urlRoutes);הורדה
app.use('/', urlRoutes);


app.get('/', (req, res) => {
    res.send('Hello World! Connected to MongoDB!');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// http://localhost:3000 הוא הנכון כדי לקבל את כל הנתונים במסד הנתונים באמצעות GET.

// נסכם שוב את כל הניתובים:

// יצירת קישור מקוצר (POST):
// http://localhost:3000/shorten
// גוף הבקשה (JSON): {"originalUrl": "YOUR_LONG_URL"}
// קבלת מידע על קישור מקוצר ספציפי (GET):
// http://localhost:3000/info/YOUR_SHORT_ID
// פתיחת קישור מקוצר בדפדפן (ניתוב מחדש):
// http://localhost:3000/YOUR_SHORT_ID
// קבלת כל הקישורים המקוצרים (GET):
// http://localhost:3000/