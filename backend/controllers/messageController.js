import { conversation as Conversation } from "../models/conversationsModel.js";
import { message as Message } from "../models/messageModel.js";
import { User } from "../models/userModel.js";
import mongoose from "mongoose";

export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;  //login user id
        const receiverId = req.params.id; //recipient user id (receiver id);
        const content = typeof req.body.message === "string" ? req.body.message.trim() : "";

        if (!mongoose.isValidObjectId(receiverId)) {
            return res.status(400).json({ message: "Invalid recipient" });
        }
        if (senderId === receiverId) {
            return res.status(400).json({ message: "You cannot message yourself" });
        }
        if (!content || content.length > 2000) {
            return res.status(400).json({ message: "Message must be between 1 and 2000 characters" });
        }
        if (!(await User.exists({ _id: receiverId }))) {
            return res.status(404).json({ message: "Recipient not found" });
        }

        let conversationDoc = await Conversation.findOne({
            participants: { $all: [senderId, receiverId], $size: 2 }
        });

        if (!conversationDoc) {
            conversationDoc = await Conversation.create({
                participants: [senderId, receiverId]
            });
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            message: content
        });

        conversationDoc.messages.push(newMessage._id);
        await conversationDoc.save();

        req.app.get("io").to(`user:${receiverId}`).emit("new-message", newMessage);

        return res.status(201).json({
            message: newMessage
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const getMessage = async (req, res) => {
    try {
        const receiverId = req.params.id;
        const senderId = req.id;
        if (!mongoose.isValidObjectId(receiverId)) {
            return res.status(400).json({ message: "Invalid recipient" });
        }

        const conversationDoc = await Conversation.findOne({
            participants: { $all: [receiverId, senderId], $size: 2 }
        }).populate({
            path: "messages",
            options: { sort: { createdAt: 1 } }
        });

        return res.status(200).json(conversationDoc?.messages || []);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};