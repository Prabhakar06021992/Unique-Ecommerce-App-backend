const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
    {
        name : {
            type:String , required : true, trim : true
        },
        email : {
            type:String , unique :true ,lowercase: true, trim: true
        },
        password : {
            type:String ,required : true
        },
        role: { type: String, enum: ["user", "admin"], default: "user" } // role check


    },{ timestamps: true }
);

// create unique index on email
userSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model('Users' , userSchema)