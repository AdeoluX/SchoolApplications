const express = require("express");
const { authController } = require("../controller");
const router = express.Router();

router.post("/agency-register", authController.registerAgencyController);
router.post("/agency-login", authController.loginController);
router.post("/student-register", authController.studentRegisterController);
router.post("/student-login", authController.studentLoginController);

module.exports = router;
