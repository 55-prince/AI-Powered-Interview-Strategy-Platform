const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {Redisclient} = require("../config/redis");
/**
 * @name registerUserController
 * @description Register a new user, exports username , email and password in the request body 
 * @access Public
 */



async function registerUserController(req,res) {

    const {username , email , password } = req.body;

    if(!username || !email || !password ){
        return res.status(400).json({
            message : "Provide provide the username , email and password "
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or : [{username} , {email}]
    })

    if(isUserAlreadyExists){
        return res.status(400).json({
            message : "Account already exists with this email address or username"
        })
    }

    const hash =  await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,email,password : hash 
    })

    const token = jwt.sign(
        {id : user._id , username : user.username},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )

    res.cookie("token" , token );

    res.status(201).json({
        message : "User registered successfully",
        user:{
            id : user._id,
            username : user.username,
            email : user.email

        }
    })

}



/**
 * @name loginUserController
 * @description login a user , expects email and password in the request body 
 * @access Public
 */

async function loginUserController(req,res){
    const {email , password } = req.body;

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message : "Invalid email or password "
        })
    }

    const isPasswordValid = await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid email or password "
        })
    }

     const token = jwt.sign(
        {id : user._id , username : user.username},
        process.env.JWT_SECRET,
        {expiresIn : "1d"}
    )

    res.cookie("token" , token )
    res.status(200).json({
        message : "User loggenIn successfully",
        user :{
            id : user._id,
            username: user.username,
            email : user.email
        }
    })
}

/**
 * @name logoutUserController
 * @description clear token in the user cookies add token in the redis blacklist
 * @access Public
 */

async function logoutUserController(req,res){
      
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "No token found"
        });
    }

    const decoded = jwt.decode(token);
    const expiryTime = decoded.exp - Math.floor(Date.now() / 1000);

    await Redisclient.set(token,"blacklisted",{ EX: expiryTime});
    res.clearCookie("token");
    return res.json({
        message: "Logged out successfully"
    });

}

/**
 * @name getMeController
 * @description get me current logged in user details 
 * @access Public
 */

async function getMeController(req, res){
    try {
        const user = await userModel.findById(req.user.id);

        // If the user doesn't exist in the database, return a 404 cleanly
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message : "user details fetched successfully",
            user : {
                id : user._id,
                username : user.username,
                email : user.email
            }
        });
    } catch (error) {
        // This will catch database errors and stop the server from crashing
        console.error("Error in getMeController:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = { 
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}