import dotenv from "dotenv";
import express from "express";
import userRouter from "./routes/userRouter.js";

// env vars
dotenv.config();
const PORT = process.env.PORT || 9090




// init app
const app = express();


// support
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routing
app.use("/user", userRouter);


//listen server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    
});
