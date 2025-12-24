const express = require('express');
const router = express.Router();
const user_jwt = require("../middlewares/user_jwt");
const subBenefitController = require('../controllers/SubBenefitController');


router.post('/sub-benefits', subBenefitController.createSubBenefit);
router.get('/sub-benefits', subBenefitController.getAllSubBenefits);
router.get('/sub-benefits/:id', subBenefitController.getSubBenefitById);
router.put('/sub-benefits/:id', subBenefitController.updateSubBenefit);
router.delete('/sub-benefits/:id', subBenefitController.deleteSubBenefit);

module.exports = router;
