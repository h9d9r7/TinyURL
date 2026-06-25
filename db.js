// db.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();
const connectionString = process.env.DB_URL;

const connectDB = async () => {
    try {
        await mongoose.connect(connectionString, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log('MongoDB connected successfully!');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1); // עצור את השרת במקרה של שגיאה בחיבור
    }
};

export default connectDB;