const express = require("express");
const { studentController } = require("../controller");
const { verify, permittedRoles } = require("../middleware/verifyToken");
const router = express.Router();

router.patch("/add-details", verify, studentController.addDetailsController);
router.get(
  "/get-required-docs",
  verify,
  studentController.getRequiredDocsController
);
router.post(
  "/:document_type/upload-document",
  verify,
  studentController.uploadDocsController
);

module.exports = router;
