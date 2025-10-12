import express from "express"
import { registerUser, loadRegister, loadLogin, login, loadHome, logOut } from "../controller/userController.js";
const router = express.Router();
import { isLogin, checkSession } from "../middlewares/auth.js";


router.get("/login", isLogin ,loadLogin);
router.post('/login',login)
router.get('/register', isLogin ,loadRegister);
router.post('/register', registerUser );
router.get('/home', checkSession ,loadHome)
router.get('/logout', checkSession ,logOut)
router.get("/",checkSession, loadHome )

export default router; 