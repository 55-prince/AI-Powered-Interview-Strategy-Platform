const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");

app.use(cookieParser());

app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}))



app.use(express.json()) ;



/*require all the routes here */
const authRouter = require("./routes/Auth.routes");
const interviewRouter = require("./routes/interview.routes")

/*require all the routes here */
app.use("/api/auth",authRouter);
app.use("/api/interview", interviewRouter);







module.exports = app ;