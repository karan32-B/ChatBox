import mongoose from "mongoose";

const conversationModel = new mongoose.Schema({
    participants: [{
        type:mongoose.Schema.Types.ObjectId,
        ref: "User"  // user model
    }],
    messages: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "message"
    }]
},{timestamps: true});

export const conversation = mongoose.model("conversation", conversationModel);
    