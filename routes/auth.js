const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

router.get("/register", (req, res) => {
    res.render("auth/register");
});

router.post("/register", async (req, res) => {
    let { username, password, licence, age, owner } = req.body;
    let newUser = new User({ username, password, licence, age, owner });
    await newUser.save();
    res.redirect("/login");
});

router.get("/login", (req, res) => {
    res.render("auth/login");
});

router.post("/login",
    passport.authenticate("local", {
        successRedirect: "/car",
        failureRedirect: "/login"
    })
);

router.get("/logout", (req, res) => {
    req.logout(() => {
        res.redirect("/login");
    });
});

module.exports = router;
