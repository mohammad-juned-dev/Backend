import jwt from "jsonwebtoken"
import Usermodel from "../model/models.js"

const authMiddleware = async (req, res, next)=>{
    try {
        const token = req.cookie.secrets;
        if(!token){
            return res.status(400).json({
                success : false,
                message : "token not found"
            })
        }
        const decode = jwt.verify(token , process.env.JWT_SECRET_KEY);
    if(!decode){
            return res.status(400).json({
                success : false,
                message : "invalid token"
            })
        }

        const user = await Usermodel.findOne({ _id : decode.id})
        req.user = user;

        next();

    } catch (error) {
         return res.status(400).json({
                success : false,
                message : `server error + ${error}`
            })
    }
}

export default authMiddleware;