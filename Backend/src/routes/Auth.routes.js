const { Router } = require("express");
const authRouter = Router();
const authController = require("../controller/auth.controller")
const authMiddleware = require("../middleware/authMiddleware");


/**
 * @route POST /api / auth / register
 * @description Register a new user
 * @access Public
 */

authRouter.post("/register",authController.registerUserController);
// {
//     "email" : "test@Test.com",
//     "username" : "prince",
//     "password" :"text"
// }

/**
 * @route POST / api / auth / register 
 * @description Register a new user 
 * @access Public
 */

authRouter.post("/login", authController.loginUserController);


/**
 * @route POST / api / auth / logout 
 * @description Logout a new user 
 * @access Public
 */

authRouter.post("/logout",authController.logoutUserController);

/**
 * @name GET / api / get-me
 * @description get the current logged-in user details 
 * @acess Public
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController);

module.exports = authRouter;

