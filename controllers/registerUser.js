const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/userModel.js");
require('dotenv').config(); 

async function registerUser(req, res){
    const data = req.body;
    if(userModel.userInfoExists(data.email, data.username)){
        return res.status(403).json({
            message: "Email or Username Already Exists"
        })
    }

    try{
        const hashedPassword = await bcrypt.hash(data.password, 10);
        userModel.addUser(data.username, data.email, hashedPassword);
        const token = jwt.sign(
            {id: userModel.getIdByMail(data.email)},
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        )

        return res.status(200).json({token});
    }catch(error){
        res.send(403).json({
            message: "Unable to Register User"
        })
    }
}

module.exports = registerUser;