import express from "express";
import Usermodel from "../models/user.model";
import { sendfiles } from "../services/storage.services";
import { generateToken } from "../utils/token";

export const registerController = async (req, res) => {
  try {
    const { username, fullname, email, password, phone, bio, dob } = req.body;
    let file = req.file;

    if (!username || !fullname || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "provide all details",
        error,
      });
    }

    const uploadfile = await sendfiles(file.buffer, file.originalname);

    const newUser = await Usermodel.create({
      username,
      fullname,
      email,
      password,
      phone,
      bio,
      dob,
      profile_pic: uploadfile.url,
    });

    const accessToken = generateToken(newUser._id, "15min");
    const refreshToken = generateToken(newUser._id, "1d");

    res.cookie("accessToken", accessToken, {
      httpOnly: true, 
      maxAge: 15 * 60 * 60 * 1000,
    });

    //   httpOnly prevent anyone to access the cookie via document.cookie in browseer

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
      error,
    });
  }
};
