// Created by: [Rozy]
// Created on: 2024-06-01
// Authentication model for user registration and login
// create user schema with fullName, email, password, and mobile fields

import mongoose, { trusted } from "mongoose";

const userSchema = new mongoose.Schema( {
    fullName : {
        type : String,
        required : true
    },
    email :{
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
    },
    mobile : {
        type : String,
        required : true,
    },
    role : {
        type : String,
        enum : ["user", "owner", "deliveryBoy"],
        required : true
    }
}, {timestamps:true})

// Create user model

const User = mongoose.model("User", users)

export default User
