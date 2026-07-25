import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

import Usermodel from "../models/user.model.js";

const authmiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.accessToken;

    if (!token) {
      return res.status(404).json({
        success: false,
        message: "token not found",
      });
    }

    let decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (!decode) {
      return res.status(401).json({
        success: false,
        message: "invalid token",
      });
    }

    const user =await Usermodel.findById(decode.id).select("-password");


    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "validation error",
      error: error.message,
    });
  }
};

export default authmiddleware;