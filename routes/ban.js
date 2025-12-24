const express = require('express');
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const StreamController = require("../controllers/StreamController");
const BanController = require("../controllers/BanController");
const OnlineUserController = require("../controllers/OnlineUserController");
const validateRequest = require("../middlewares/validate_request");
const {
  assignUserSchema, assignProfileSchema
} = require("../schema/dashboard.schema");



router.get(
    "/get_allbantype",
    user_jwt,
    BanController.getAllBanType
 );

router.get(
    "/get_allbanduration",
    user_jwt,
    BanController.getAllBanDuration
 );

router.post(
    "/ban_byuserID",
    user_jwt,
    BanController.banUserbyUserID
 );

router.post(
    "/contactus",
    user_jwt,
    BanController.contactus
 );

router.post(
    "/update_followerchat",
    user_jwt,
    BanController.saveFollowerOnlyChat
 );

router.get(
    "/get_followerchat",
    user_jwt,
    BanController.getFollowerOnlyChat
 );

module.exports = router;