const express = require("express");
const registerUserController = require("../controllers/registerUser");
const loginUserController = require("../controllers/loginUser");

const router = express.Router();

router.post("/register", registerUserController);
router.post("/login", loginUserController);

module.exports = router;