require("dotenv").config();
const app = require("./src/app");
const connectToDb = require("./src/config/database");
const {connectToRedis} = require("./src/config/redis");


async function startServer() {
    try {
        await connectToDb();
        await connectToRedis();

        app.listen(3000, () => {
            console.log("Server is running on port 3000");
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();