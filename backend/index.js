import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from "cookie-parser";
import userRouter from './router/userRouter.js';


const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

app.use("/user",userRouter);


mongoose.connect("mongodb+srv://ecom-app-practice:anil%401234@cluster0.kmgdxfa.mongodb.net/hello?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => app.listen(5000))
  .then(()=> console.log("Connection is Successfull && Listening to localhost Port 5000"))
  .catch((err) => console.log(err));

app.get("/", (req, res)=> {
    res.send("Hello Listening to api")
})
