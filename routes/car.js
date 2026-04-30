const express = require("express");
const router = express.Router();
const Car = require("../models/car");

function isLoggedIn(req, res, next){
    if(req.isAuthenticated()){
        return next();
    }
    res.redirect("/login");
}

router.get("/", isLoggedIn, async (req, res) => {
    let cars = await Car.find();
    res.render("car/index", { cars });
});

router.get("/new", isLoggedIn, (req, res) => {
    res.render("car/new");
});

router.post("/", isLoggedIn, async (req, res) => {
    let car = new Car(req.body);
    await car.save();
    res.redirect("/car");
});

router.get("/:id", isLoggedIn, async (req, res) => {
    let car = await Car.findById(req.params.id);
    res.render("car/show", { car });
});

router.get("/:id/edit", isLoggedIn, async (req, res) => {
    let car = await Car.findById(req.params.id);
    res.render("car/edit", { car });
});

router.post("/:id/edit", isLoggedIn, async (req, res) => {
    let { price, seater } = req.body;
    await Car.findByIdAndUpdate(req.params.id, { price, seater });
    res.redirect(`/car/${req.params.id}`);
});

module.exports = router;
