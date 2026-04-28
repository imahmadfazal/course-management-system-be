const jwt = require("jsonwebtoken");
const signupCollection = require("../config/signupCollection");


const authMiddleware = async(req,res,next)=>{
    try {
        const authHeader =req.headers["authorization"];
        if(authHeader){
            const token = authHeader.split(" ")[1];
            //  console.log("2")
            const decoded=jwt.verify(token, process.env.JWT_SECRET);
            //  console.log("3")
            req.user = decoded;
            // console.log(req.user.userId)
            next();
        } else {
            res.status(401).json({ message: "Authorization header is missing" });
        }
    } catch (error) {
        res.status(401).json({ message: "Invalid token" });
    }
    
}

module.exports=authMiddleware;