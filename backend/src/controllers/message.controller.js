import userModel from "../models/user.model.js";
import messageModel from "../routes/message.routes.js";

import cloudinary from "../lib/cloudinary.js";

export const getUsersForSidebar = async(req,res)=>{
    try {
        
        const loggedInUserId = req.user._id;
        
        const filteredUsers = await userModel.find({_id:{$ne:loggedInUserId}}).select("-password");

        res.status(200).json(filteredUsers);

    } catch (error) {
        console.error("Error in getUserForSidebar:",error.message); 
        res.status(500).json({error:"Internal server error"});
    }
};


export const getMessages = async(req,res)=>{
    try {
        
        const {id:userToChatId} = req.params;

        const myId = req.user._id;

        const messages = await messageModel.find({
            $or: [
                {senderId:myId, receiverId:userToChatId},
                {senderId:userToChatId, receiverId:myId}
            ]
        });

        res.status(200).json(messages);

    } catch (error) {
        console.error("Error in getUserForSidebar:",error.message); 
        res.status(500).json({error:"Internal server error"});
    }
};

export const sendMessages = async(req,res)=>{};