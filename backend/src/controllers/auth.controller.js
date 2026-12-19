import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js"
import { generateToken } from "../utils/utils.js";

export const signup = async (req,res)=>{

    const {fullName,email,password} = req.body;

    try {
        if(!fullName||!email||!password){
            return res.status(400).json({
                message:"All fields are required"
            });

        if(password.length<6){
            return res.status(400).json({
                message:"Password must be at-least 6 character long"
            }); 
            }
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
            password:hashedPassword
        });

        if(newUser){
            generateToken(newUser._id , res);
            await newUser.save();
            res.status(201).json({
                message:"User created successfully",
                newUser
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

export const login = async (req,res)=>{};

export const logout = async (req,res)=>{};

export const updateProfile = async (req,res)=>{};
