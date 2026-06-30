const followModel = require('../models/follow.model')
const userModel = require('../models/user.model')


// User request to follow
async function followUserController(req,res){
    followerUsername =  req.user.username
    followeeUsername =  await userModel.findOne({username:req.params.username})

    //Check User Exists ?
    if(!followeeUsername){
        return res.status(404).json({
            message : "This user does't Exist"
        }) 
    }

    //Check follower!==followee
    followeeUsername = req.params.username
   if(followerUsername===followeeUsername) {
    return res.status(400).json({
        message : "You cannot follow yourself"
    })
   }

   //Check for Alreadyfollowing
   const alreadyFollowing = await followModel.findOne({
        follower : followerUsername ,
        followee : followeeUsername
   })
   if(alreadyFollowing){
    return res.status(200).json({
        message : `You are Alrady following to ${followeeUsername}`,
    })
   }    


   //user Following
    const followRecord = await followModel.create({
        follower : followerUsername ,
        followee : followeeUsername ,
        status : "pending"
    })

    res.status(201).json({
        message : `${followerUsername} Requested to ${followeeUsername}`,
        followRecord
    })
   
}

// User accepted their requests
async function acceptFollowRequestController(req,res){
     const profilename = req.user.username ;
     const follwername = req.params.idd ;

     const isRelationExist = await followModel.findOne({follower:follwername,followee:profilename})

     if(!isRelationExist){
        return res.status(404).json({
            message : "You Don't have Relation"
        })
     }

    //  yadi relation pahele se exits karta hai aur vo already accecpted ho to 
    if(isRelationExist.status==="accepted"){
        return  res.status(400).json({
            message : "You Already accepted Request"
        })
    }

     const followRecord = await followModel.findOneAndUpdate({
        follower : follwername ,
        followee : profilename ,
        status : "pending"
    },{follower : follwername ,
        followee : profilename ,
        status : "accepted"},{new:true})

    res.status(201).json({
        message : `${follwername} following to ${profilename}`,
        followRecord
    })
      
}

// User rejected their requests
async function rejectFollowRequestController(req,res){
     const profilename = req.user.username ;
     const follwername = req.params.idd ;

     const isRelationExist = await followModel.findOne({follower:follwername,followee:profilename})

     if(!isRelationExist){
        return res.status(404).json({
            message : "You Don't have Relation"
        })
     }

     const followRecord = await followModel.findOne({ follower : follwername ,
        followee : profilename ,
        status : "accepted"})
     if(followRecord){ 
    return res.status(401).json({
    message : "You have to Unfollow the User"})
  }

  else {
     const deleterecord = await followModel.findOneAndDelete({
        follower : follwername ,
        followee : profilename ,
        status : "pending"
    })

    res.status(201).json({
        message : `${profilename} Rejected follow request to ${follwername}`,
    })
}
      
}

// User unfollow request
async function unfollowUserController(req,res){
     followerUsername =  req.user.username
    followeeUsername =  req.params.username

    //checking is he following ?
   const isfollowing = await followModel.findOne({
     follower : followerUsername ,
     followee : followeeUsername ,
   })

   if(!isfollowing){
   return res.status(200).json({
    message : `You are not following ${followeeUsername}`
   })
}
  

// unfollow
   await followModel.findByIdAndDelete(isfollowing._id)
   res.status(200).json({
    message : `You have unfollowed  ${followeeUsername}`
   })
  
}

// Remove Follower
async function removeFollowerController(req,res){
    const profilename = req.user.username ;
     const follwername = req.params.idd ;

     const isRelationExist = await followModel.findOne({follower:follwername,followee:profilename})

     if(!isRelationExist){
        return res.status(404).json({
            message : "You Don't have Relation"
        })
     }

     const removeFollower = await followModel.findByIdAndDelete(isRelationExist._id)

     res.status(201).json({
        message : `${profilename} removed ${follwername}`,
        removeFollower
     })
}

// Fetch All Users
async function fetchAllUsers(req,res){
    const data = await userModel.find()
    return res.status(200).json({
       message : "Fetch All Users Successfully" ,
       Users : data 
    }) 
}

// Fetch All Following User
async function fetchAllFollowings(req,res){
    const profilename = req.user.username ; 
    const data = await followModel.find({follower:profilename})

    const followusernames = data.map(item=>item.followee)
    const users = await userModel.find({username : {$in:followusernames}})


     let statususer = {};

     data.forEach(item=>{
       statususer[item.followee] = item.status 
     })

   const results = users.map(user=>({
       ...user.toObject(),
       status: statususer[user.username] 
     }))

    return res.status(200).json({
        message:"Fetch All Following",
        following : results,
    })
}


// Fetch All Followers User
async function fetchAllFollowers(req,res){
    const profilename = req.user.username ; 
    const data = await followModel.find({followee:profilename})

     const followusernames = data.map(item=>item.follower)
    const users = await userModel.find({username : {$in:followusernames}})
    
    return res.status(200).json({
        message:"Fetch All Follower",
        following : users
    })
}




module.exports = {
    followUserController,
    acceptFollowRequestController ,
    rejectFollowRequestController ,
    unfollowUserController ,
    removeFollowerController ,
    fetchAllUsers ,
    fetchAllFollowings ,
    fetchAllFollowers
}