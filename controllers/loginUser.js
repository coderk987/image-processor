const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel.js");
require('dotenv').config(); 

async function loginUserController(req, res){
    const data = req.body;
    
    try{
        const isValidUser = userModel.validUser(data.email, data.password);
        if(isValidUser){
            const token = jwt.sign(
                {id: userModel.getIdByMail(data.email)},
                process.env.JWT_secret,
                {expiresIn: "1h"}
            )
            return res.status(200).json({token}); 
        }else{
            return res.status(403).json({
                message: "Invalid Email or Password"
            })
        }
    }catch(err){
        return res.status(500).json({
            message: err.message
        })
    }
}

module.exports = loginUserController;