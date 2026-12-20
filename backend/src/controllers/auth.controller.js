import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js"
import { generateToken } from "../utils/utils.js";
import cloudinary from "../lib/cloudinary.js"

export const signup = async (req,res)=>{

    const {fullName,email,password} = req.body;

    try {
        if(!fullName||!email||!password){
            return res.status(400).json({
                message:"All fields are required"
            });
        }
        if(password.length<6){
            return res.status(400).json({
                message:"Password must be at-least 6 character long"
            }); 
            }
        

        const user = await userModel.findOne({email});

        if(user){
            return res.status(400).json({
                message:"User already exist"
            });
        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(password,salt);

        const newUser = new userModel({
            fullName,
            email,
            password:hashedPassword,
            isOnline:true,
            lastSeen:new Date()
        });

        if(newUser){
            await newUser.save();
            generateToken(newUser._id , res);
            res.status(201).json({
                _id: newUser._id,
                fullName:newUser.fullName,
                email:newUser.email,
                profilePic: newUser.profilePic,
                createdAt: newUser.createdAt,
                isOnline: true,
                lastSeen: newUser.lastSeen
            })
        }
        else{
            res.status(400).json({
                message:"Invalid user data"
            })
        }
    } catch (error) {
        console.log("Error in signup controller:",error.message);
        res.status(500).json({message:"Internal server error"})
    }

};

export const login = async (req,res)=>{
    
    const {email,password} = req.body;

    try {
        const user = await userModel.findOne({email});
        if(!user){
            return res.status(400).json({message:"Invalid credentials"});
        }

        const isPasswordValid = await bcrypt.compare(password,user.password);

        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid credentials"});
        }

        user.isOnline = true;
        user.lastSeen = new Date();
        await user.save();

        generateToken(user._id,res);

        res.status(200).json({
            _id:user._id,
            fullName:user.fullName,
            email:user.email,
            profilePic: user.profilePic,
            createdAt: user.createdAt,
            isOnline: true,
            lastSeen: user.lastSeen
        })
    } catch (error) {
        console.log("Error in login controller:",error.message);
        res.status(500).json({message:"Internal server errror"});
    }

};

export const logout = async (req,res)=>{
    try {
        const token = req.cookies?.jwt;
        if(token){
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                if(decoded?.userId){
                    await userModel.findByIdAndUpdate(decoded.userId, {
                        isOnline: false,
                        lastSeen: new Date()
                    });
                }
            } catch {
                // Ignore invalid/expired token during logout
            }
        }
        
        res.cookie("jwt","",{maxAge:0});
        res.status(200).json({message:"Logged out successfully"});

    } catch (error) {
        console.log("Error in logout controller:",error.message);
        res.status(500).json({message:"Internal server error"})
    }
};

export const updateProfile = async (req,res)=>{
    try {

        const {profilePic} = req.body;

        const userId = req.user._id;

        if(!profilePic){
            return res.status(400).json({message:"Profile picture is required"});
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic);

        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            {profilePic:uploadResponse.secure_url},
            {new:true}
        ).select("-password")

        res.status(200).json(updatedUser);

    } catch (error) {
        console.log("Error in updateProfile controller:",error.message);
        res.status(500).json({message:"Internal server error"})
    }
};

export const checkAuth = async (req,res)=>{
    try {
        await userModel.findByIdAndUpdate(req.user._id, {
            isOnline: true,
            lastSeen: new Date()
        });
        res.status(200).json({
            ...req.user.toObject(),
            isOnline: true,
            lastSeen: new Date()
        });
    } catch (error) {
        console.log("Error in checkAuth controller:",error.message);
        res.status(500).json({message:"Internal server error"})
    }
}

export const heartbeat = async (req,res)=>{
    try {
        const now = new Date();
        await userModel.findByIdAndUpdate(req.user._id, {
            isOnline: true,
            lastSeen: now
        });
        res.status(200).json({ isOnline: true, lastSeen: now });
    } catch (error) {
        console.log("Error in heartbeat controller:",error.message);
        res.status(500).json({message:"Internal server error"})
    }
}