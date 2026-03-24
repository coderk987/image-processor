const bcrypt = require("bcrypt");
const db = require("../data/db.js");

class UserModel{
    static addUser(username, email, password){
        const addUserQuery = db.prepare(`INSERT INTO Users (UserName, Email, HashedPassword) 
        Values (?, ?, ?);`);
        addUserQuery.run(username, email, password);
    }

    static async validUser(email, password){
        const getUserQuery = db.prepare(`SELECT HashedPassword FROM Users WHERE Email = ?;`);
        const dbResult = getUserQuery.get(email);

        if(dbResult) return false;

        const isValidPassword = await bcrypt.compare(password, dbResult.HashedPassword)
        return isValidPassword;
    }

    static async getIdByMail(email){
        const getIdQuery = db.prepare(`SELECT UserID From Users WHERE Email = ?;`);
        const dbResult = getIdQuery.get(email);

        if(!dbResult) throw new Error("User does Not Exist.");
        else return dbResult.UserID;
    }

    static userInfoExists(email, username){
        const getIdQuery = db.prepare(`SELECT UserID From Users WHERE Email = ? OR UserName=?;`);
        const dbResult = getIdQuery.get(email, username);

        return dbResult;
    }
}

module.exports = UserModel;