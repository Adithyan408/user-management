import { User } from "../model/userModel.js";
import bcrypt from "bcrypt";

const saltround = 10;

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const mail = await User.findOne({ email });

    if (mail)
      return res.render("user/register", {
        errors: "User Already exists",
        signup: null,
        layout: false,
      });

    const hashedPassword = await bcrypt.hash(password, saltround);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    res.render("user/login", {
      signup: "User created Successfully",
      errors:null,
      layout: false,
    });
  } catch (error) {
    console.log(error.message);
  }
};

export const logOut = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};

export const login = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.render("user/login", {
        errors: "User Does not Exist",
        signup:null,
        layout: false,
      });

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.render("user/login", {
        errors: "Wrong password",
        layout: false,
      });

    req.session.user = {
      _id: user._id,
      username: user.username,
      email: user.email,
    };
    res.redirect("/home");
  } catch (error) {
    console.log(error.message);
  }
};
export const loadRegister = (req, res) => {
  console.log("Loading");
  res.render("user/register", { errors: null, signup:null });
};

export const loadLogin = (req, res) => {
  res.render("user/login", { signup: null,errors: null });
};

export const loadHome = (req, res) => {
  const username = req.session.user.username;
  res.render("user/home", { username });
};
