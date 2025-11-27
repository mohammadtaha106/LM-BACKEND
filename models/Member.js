import mongoose from "mongoose";

const memberSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        membershipDate: {
            type: Date,
            default: Date.now,
        },
        phone:{
            type: String,
            required: true,
        },
        borrowingLimit :{
            type: Number,
            default: 3,
        },
        role : {
            type: String,
            enum: ['student', 'teacher', 'staff'],
            default: 'student',
        }
    },
    { timestamps: true }
);

export const Member = mongoose.model("Member", memberSchema);
