import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        username: { type: String, required: true },
        text: { type: String, required: true },
    },
    { timestamps: true }
);

export const Message = mongoose.model("Message", messageSchema);
