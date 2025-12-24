const express = require("express");
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const ShopController = require("../controllers/ShopController");
const validateRequest = require("../middlewares/validate_request");


router.get(
    "/get_shops",
    user_jwt,
    ShopController.getShops
 );

router.get(
    "/get_redeemshops",
    user_jwt,
    ShopController.getRedeems
 );

router.post(
    "/make_buy",
    user_jwt,
    ShopController.makeBuy
 );

router.post(
    "/make_redeem",
    user_jwt,
    ShopController.makeRedeem
 );

router.get(
    "/get_redeemhistory", 
    user_jwt, 
    ShopController.redeemHistory
);

router.get(
    "/get_redeemhistory_filter", 
    user_jwt, 
    ShopController.redeemHistoryFilter
);

module.exports = router;