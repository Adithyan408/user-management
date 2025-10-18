import express, { urlencoded } from "express";
import userRouter from "./routes/user.js";
import AdminRouter from "./routes/admin.js";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./db/connectDB.js";
import session from "express-session";
import nocache from "nocache";
import dotenv from "dotenv";
import methodOverride from "method-override";
import MongoStore from "connect-mongo";


dotenv.config();


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(nocache())
app.use(session({
  secret : "strong_key",
  resave : false,
  saveUninitialized :true,
  cookie:{maxAge: 600000},
  store:  MongoStore.create({
        mongoUrl: 'mongodb://localhost:27017/userAuth', 
        ttl: 14 * 24 * 60 * 60,
        autoRemove: 'native' 
    })
}))

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

app.use("/", userRouter);
app.use("/admin", AdminRouter);

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static("public"));

app.use((req, res) => {
  res.status(404).render("404")
})

connectDB();
app.listen(5050, () => {
  console.log("App is running");
});
