import User from "../models/user.js";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js"
import bcrypt from "bcrypt";
import generateAccessToken from "../utils/jwt.js";

export const signUpController = catchAsync(async (req, res) => {
    const { name, email, password, role } = req.body;
    const existUser = await User.findOne({ email })
    if (existUser) {
        throw new AppError('Email already exist', 409)
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new User({
        name,
        email,
        password: hashedPassword,
        role
    })
    await newUser.save();

    return res.status(201).json({
        success: true,
        message: "You are Registered successfully"
    });

})

export const loginController = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
        throw new AppError('Invalid email or password', 401)
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        throw new AppError('Invalid email or password', 401)
    }
    if (!user.isActive) {
        throw new AppError("Your account is inactive", 403);
    }

    const accessToken = generateAccessToken(
        user._id.toString(),
        user.role
    );

    return res.status(200).json({
        success: true,
        message: "Login successful",
        accessToken,
        user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
            isEmailVerified: user.isEmailVerified,
        }
    });
})
export const getCurrentUserController = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user!.userId).select(
        "_id name email role isEmailVerified isActive"
    );

    if (!user || !user.isActive) {
        return next(new AppError("User account is unavailable", 401));
    }

    return res.status(200).json({
        success: true,
        message: "Current user retrieved successfully",
        user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
            isEmailVerified: user.isEmailVerified,
        },
    });
});