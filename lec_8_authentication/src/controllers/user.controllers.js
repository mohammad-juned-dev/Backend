import userModel from "../model/models.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import env from "dotenv";
import "dotenv/config"


const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: " please enter al details",
      });
    }

    const hashPass = bcrypt.hashSync(password, 10);

    const newUser = await userModel.create({
      name,
      email,
      password: hashPass,
    });
    if (!newUser) {
      return res.status(400).json({
        success: false,
        message: "user registration failed",
      });
    }
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });

    res.cookie("secret", token);
    return res.status(201).json({
      success: true,
      message: "user registration successfull",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error " + error,
    });
  }
};

const loginController = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "please provide all details",
      });
    }
    const user = await userModel.findOne({ email: email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    const comparePass = bcrypt.compareSync(password, user.password);
    
    if (!comparePass) {
      return res.status(404).json({
        success: false,
        message: "invalid username or password",
      });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1h",
    });

    res.cookie("secret", token);

     return res.status(201).json({
      success: true,
      message: "user loggedIn",
      data: user,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `internal server error ${error}`,
    });
  }
};

export {registerController ,loginController}