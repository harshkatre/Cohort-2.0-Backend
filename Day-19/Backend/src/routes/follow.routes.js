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



module.exports = followRouter