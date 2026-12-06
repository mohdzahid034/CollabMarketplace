import IUser from "../models/user.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js"
import bcrypt from "bcrypt";

export const signUpController = catchAsync( async( req, res ) => {
    const {name, email, password, role} = req.body;
    const existUser = await IUser.findOne({email})
    if (existUser){
        throw new AppError('Email is already in use', 409)
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    
    const newUser = new IUser({
        name,
        email,
        password: hashedPassword,
        role
    })
    await newUser.save();

    return res.status(201).json({
        success: true,
        message: "User registered successfully"
    });

})