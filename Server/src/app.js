import express from 'express';
import employeRouter from './router/employeRouter.js';
import connectDB from './DB/connectDB.js';
import cors from 'cors';



const app = express();
const PORT = 9000;

connectDB();
app.use(express.json());
app.use(cors());

app.use("/api/employe", employeRouter);

app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})