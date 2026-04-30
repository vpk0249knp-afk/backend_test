const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

const User = require("./models/user");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/test");

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(
    async (username, password, done) => {
        let user = await User.findOne({ username });
        if (!user) return done(null, false);
        if (user.password !== password) return done(null, false);
        return done(null, user);
    }
));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
    let user = await User.findById(id);
    done(null, user);
});

app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    next();
});

app.use("/", require("./routes/auth"));
app.use("/car", require("./routes/car"));

app.listen(3000);
