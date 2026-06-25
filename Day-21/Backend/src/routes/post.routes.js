const express = require('express')
const postRouter  =  express.Router()
const multer = require('multer')
const upload = multer({ storage:multer.memoryStorage() })
const postController = require('../controllers/post.controller')
const identifyUser = require('../middleware/auth.middleware')

postRouter.post("/",upload.single("img"),identifyUser,postController.createpostController)

postRouter.get("/get/post",identifyUser,postController.getpostController)

postRouter.get("/details/:postId",identifyUser,postController.getPostDetailsController)

postRouter.post("/like/:postId",identifyUser,postController.likePostController)

postRouter.get("/feed",identifyUser,postController.getFeedController)

module.exports = postRouter 