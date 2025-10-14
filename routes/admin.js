import express from "express";
import { loadLogin, addUser, loadDash, postUser, adminLogin, adminLogout, userView, userEdit, editUserPost, deleteUser } from "../controller/adminController.js";
import { checkSession, isLogin } from "../middlewares/adminAuth.js";
const router = express.Router();

router.get("/login", isLogin ,loadLogin);
router.get('/dashboard', checkSession, loadDash);
router.get('/add', addUser);
router.get('/logout', checkSession, adminLogout)
router.get('/view/:id', checkSession, userView)
router.get('/edit/:id', checkSession, userEdit)


router.post('/login', adminLogin)
router.post('/add', postUser);
router.put('/edit/:id', checkSession, editUserPost);
router.delete('/edit/:id', checkSession, deleteUser)





export default router;
