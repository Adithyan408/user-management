import bcrypt from "bcrypt";
import { Admin } from "../model/adminModel.js";
import { User } from "../model/userModel.js";
import dotenv from "dotenv";

dotenv.config()


export const loadLogin = async (req, res) => {
  res.render("admin/login", { message: null });
};

export const adminLogin = async (req, res) => {
    try {
        const {email, password} = req.body;
        const admin = process.env.ADMIN_EMAIL;
        if (email != process.env.ADMIN_EMAIL) {
            return res.render('admin/login', { message: "Invalid Credentials", layout: false });
        }
        
        if (password != process.env.ADMIN_PASSWORD) {
            return res.render('admin/login', { message: "Invalid Credentials", layout: false });
        }
        req.session.admin = {
            _id: admin._id,
            username: admin.username,
            email: admin.email,
            blocked: admin.blocked
        };
        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error(err);
        res.render('admin/login', { message: "Something went wrong", layout: false });
    }
};


export const addUser = async (req, res) => {
  res.render("customer/add");
};

export const postUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const usernameExist = await User.findOne({ email });
    const emailExist = await User.findOne({ username });
    if (usernameExist) {
      return res.render("customer/add", { msg: "Username is already taken." });
    }
    if (emailExist) {
      return res.render("customer/add", {
        msg: "User with same email exists.",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashedPassword });
    res.redirect("/admin/dashboard");
  } catch (error) {
    console.error(error);
  }
};

export const loadDash = async (req, res) => {
  try {
    if (!req.session.admin) return res.redirect("/admin/login");
    const perPage = 10;
    const page = parseInt(req.query.page) || 1;
    const customers = await User.find({})
      .sort({ username: -1 })
      .skip(perPage * (page - 1))
      .limit(perPage)
      .exec();
    const count = await User.countDocuments({});
    res.render("index", {
      messages: [],
      customers,
      layout: false,
      current: page,
      pages: Math.ceil(count / perPage),
    });
  } catch (error) {
    res.redirect("/admin/login");
  }
};

export const userView = async(req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.render('customer/view',{user})
    } catch (error) {
        console.error(error);
    }
}

export const userEdit = async(req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.render('customer/edit',{user});
    } catch (error) {
        console.log(error);
    }
}

export const editUserPost = async(req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, {username: req.body.username, email: req.body.email });
        res.redirect('/admin/dashboard');
    } catch (error) {
        console.error(error);
    }
}

export const deleteUser = async(req, res) => {
    try{
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/admin/dashboard');
    } catch(error){
        console.error(error);
    }
}

export const  searchUser = async (req, res) => {
    try {
        const search = req.query.search?.trim() || "";
        if(!search) {
            return res.render("search", {user: []});
        }
        const searchNoSpecialChar = search.replace(/[^a-zA-Z0-9]/g, "");
        const users = await User.find({ $or: [{username: {$regex: new RegExp(searchNoSpecialChar,"i")}}, {email: {$regex: search, $options: "i"}}]});
        res.render("search", {user: users});
    } catch (error) {
        console.error(error);
      res.render("search", {user: []});
    }
}

export const blockUser = async (req, res) => {
    try {
        let block = await User.findById(req.params.id);
        if(block.blocked){
            await User.findByIdAndUpdate(req.params.id, {blocked: false});
        } else {
            await User.findByIdAndUpdate(req.params.id, {blocked: true})
        }
        res.redirect('/admin/dashboard');
    } catch (error) {
        console.error(error);
        res.redirect("/admin/dashboard");
    }
}

export const adminLogout = (req, res) => {
    req.session.destroy();
    res.redirect('/admin/login')
}