const express = require("express");
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const BrowseController = require("../controllers/BrowseController");
const validateRequest = require("../middlewares/validate_request");


router.get(
    "/main_category", 
    BrowseController.getMainCategory
);

router.get(
    "/second_category", 
    BrowseController.getSecondCategory
);

router.get(
    "/second_category_list", 
    user_jwt, 
    BrowseController.getCategory
);

router.get(
    "/categoryDetail", 
    BrowseController.getDetailCategory
);

router.get(
    "/categoryByMainID", 
    BrowseController.getCategoryDataByMainCategory
);

router.get(
    "/liveByMainID", 
    BrowseController.getLiveDataByMainCategory
);

router.get(
    "/liveByCategoryID", 
    BrowseController.liveByCategoryID
);

router.get(
    "/vodbycategoryid", 
    BrowseController.VODByCategoryID
);

router.get(
    "/liveByTagID", 
    BrowseController.liveByTagID
);

router.get(
    "/VODByTagID", 
    BrowseController.VODByTagID
);

module.exports = router;
