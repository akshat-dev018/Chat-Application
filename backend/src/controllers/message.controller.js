import userModel from "../models/user.model.js";
import messageModel from "../models/message.model.js";

import cloudinary from "../lib/cloudinary.js";

import { io } from "../lib/socket.js";

const ONLINE_THRESHOLD_MS = 90 * 1000; // 90 seconds

export const getUsersForSidebar = async(req,res)=>{
    try {
        
        const loggedInUserId = req.user._id;
        
        const filteredUsers = await userModel.find({_id:{$ne:loggedInUserId}}).select("-password");

        const now = Date.now();
        const usersWithPresence = filteredUsers.map((user) => {
            const userObj = user.toObject();
            const lastSeenMs = userObj.lastSeen ? new Date(userObj.lastSeen).getTime() : 0;
            const isOnline = Boolean(userObj.isOnline && (now - lastSeenMs < ONLINE_THRESHOLD_MS));
            return { ...userObj, isOnline };
        });

        res.status(200).json(usersWithPresence);

    } catch (error) {
        console.error("Error in getUsersForSidebar:",error.message); 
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
        console.error("Error in getMessages:",error.message); 
        res.status(500).json({error:"Internal server error"});
    }
};

export const sendMessages = async(req,res)=>{
    try {
        
        const {text,image} = req.body;

        const {id:receiverId} = req.params;

        const senderId = req.user._id;

        if(!text?.trim() && !image){
            return res.status(400).json({message:"Message text or image is required"});
        }

        let imageUrl;
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        };

        const newMessage = new messageModel({
            senderId,
            receiverId,
            text: text?.trim() || "",
            image:imageUrl
        });

        await newMessage.save();

        // Emit real-time message to all active sockets of receiver
        io.to(String(receiverId)).emit("newMessage", newMessage);

        res.status(201).json(newMessage);

    } catch (error) {
        console.error("Error in sendMessage:",error.message); 
        res.status(500).json({error:"Internal server error"});
    }
};