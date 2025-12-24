const express = require("express");
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const RecommandationController = require("../controllers/RecommandationController");
const validateRequest = require("../middlewares/validate_request");


router.get(
    "/get_recommandationliveAPI1", 
    RecommandationController.getLiveRecommandationAPI1
);

router.get(
    "/get_recommandationliveAPI2", 
    RecommandationController.getLiveRecommandationAPI2
);

router.get(
    "/get_recommandationliveAPI3", 
    RecommandationController.getLiveRecommandationAPI3
);

router.get(
    "/get_recommandationliveAPI4", 
    RecommandationController.getLiveRecommandationAPI4
);

router.get(
    "/get_recommandationliveAPI5", 
    RecommandationController.getLiveRecommandationAPI5
);

router.get(
    "/get_recommandationliveAPI6", 
    RecommandationController.getLiveRecommandationAPI6
);

router.get(
    "/get_recommandationliveAPI7", 
    RecommandationController.getLiveRecommandationAPI7
);

router.get(
    "/make_recommandation", 
    RecommandationController.getAllRecommandation
);

module.exports = router;