const mongoose = require('mongoose')

const followSchema = new mongoose.Schema({
    follower : {
        type : mongose.Schema.Types.ObjectId ,
        ref : "users" ,
        required : [true,"Follower Id is required"]
    } ,
    followee : {
        type : mongose.Schema.Types.ObjectId ,
        ref : "users" ,
        required : [true,"Followee Id is required"]
    }
}, 
    { timestamps : true}
)

const followModel = mongoose.model("follow",followSchema)


module.exports = followModel