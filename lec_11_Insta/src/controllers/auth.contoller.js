import express from "express";
import Usermodel from "../models/user.model.js";
import { sendfiles } from "../services/storage.services.js";
import { generateToken } from "../utils/token.js";

export const registerController = async (req, res) => {
  try {
    const { username, fullname, email, password, phone, bio, dob } = req.body;
    let file = req.file;

    if (!username || !fullname || !email || !password || !phone || !file) {
      return res.status(400).json({
        success: false,
        message: "provide all details",
      });
    }

    const uploadedfile = await sendfiles(file.buffer, file.originalname);

    const newUser = await Usermodel.create({
      username,
      fullname,
      email,
      password,
      phone,
      bio,
      dob,
      profile_pic: uploadedfile.url,
    });

    const accessToken = generateToken(newUser._id, "15min");
    const refreshToken = generateToken(newUser._id, "1d");

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    // //   httpOnly prevent anyone to access the cookie via document.cookie in browseer

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });

    return res.status(201).json({
      success: true,
      message: "User registered",
      data: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error in controller",
      error: error || error.message,
    });
  }
};

export const logincontroller = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email, password);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "bad request. provide alll details",
      });
    }

    const isExisted = await Usermodel.findOne({ email: email });

    console.log(isExisted);

    if (!isExisted) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    console.log(password);

    const checkPass = isExisted.comparePass(password);
    console.log(checkPass);

    if (!checkPass) {
      return res.status(401).json({
        success: false,
        message: "invalid credentials",
      });
    }

    //password for Alice  :  123456789

    const accessToken = generateToken(isExisted._id, "15min");
    const refreshToken = generateToken(isExisted._id, "1d");

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "loggedin successfully",
      data: isExisted,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error in controller",
      error: error.message,
    });
  }
};

export const deleteuser = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "did not recieve user from authmiddleware",
      });
    }
    const deleteuser = await Usermodel.findByIdAndDelete(user.id);

    return res.status(200).json({
       success: true,
      message: "user deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error in controller",
      error: error.message,
    });
  }
};
