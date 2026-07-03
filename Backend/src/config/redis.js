const { createClient } =  require("redis");

const Redisclient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: 'ethical-title-neofine-79064.db.redis.io',
        port: process.env.REDIS_PORT
    }
});




async function connectToRedis(){
    try{
        await Redisclient.connect();
        console.log("Connected to Redis");
    }
    catch(err){
        console.log(err);
    }
}



module.exports = {connectToRedis , Redisclient};

