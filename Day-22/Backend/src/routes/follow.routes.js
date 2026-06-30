const express = require('express')
const followRouter = express.Router()
const followController = require('../controllers/follow.controller')
const identifyUser = require('../middleware/auth.middleware')

// Following request
followRouter.post("/follow/:username",identifyUser,followController.followUserController)

// Follow Accepted request
followRouter.post("/follow/accepted/:idd",identifyUser,followController.acceptFollowRequestController)

// Follow Rejected request
followRouter.delete("/follow/rejected/:idd",identifyUser,followController.rejectFollowRequestController)

// Unfollowing
followRouter.post("/unfollow/:username",identifyUser,followController.unfollowUserController)


// Remove Follower
followRouter.post("/remove/:idd",identifyUser,followController.removeFollowerController)


//Fetch All Users
followRouter.get("/all/users",identifyUser,followController.fetchAllUsers)

// Fetch All Following
followRouter.get("/all/following",identifyUser,followController.fetchAllFollowings)

// Fetch All Followers
followRouter.get("/all/follower",identifyUser,followController.fetchAllFollowers)


module.exports = followRouter