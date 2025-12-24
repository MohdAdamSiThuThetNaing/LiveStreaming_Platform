const express = require("express");
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const ChatController = require("../controllers/ChatController");
const validateRequest = require("../middlewares/validate_request");


router.get(
    "/chatdata_live", 
    user_jwt, 
    ChatController.chatDataByLiveID
);

router.get(
    "/chatdata_livehistory", 
    user_jwt, 
    ChatController.chatDataByLiveHistoryID
);

router.get(
    "/channeldata_live", 
    user_jwt, 
    ChatController.channelDataByLiveID
);

router.get(
    "/searchbyusername", 
    user_jwt, 
    ChatController.searchByUser
);

router.get(
    "/chatlist_users", 
    user_jwt, 
    ChatController.chatlistByUser
);

module.exports = router;