const express = require("express");
const { adminController } = require("../controller");
const { verify, permittedRoles } = require("../middleware/verifyToken");
const { Roles } = require("../utils/constants");
const router = express.Router();

router.post(
  "/create-user",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.createStaffController
);
router.get(
  "/list-users",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.listUsersController
);
router.get(
  "/:id/user",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.getOneUserController
);
router.patch(
  "/:id/user",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.updateStaffController
);

router.post(
  "/create-document",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.createDocumentController
);

router.get(
  "/list-document-types",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.listDocumentTypesController
);

router.get("/countries", (req, res) => {
  const { countries } = require("../utils/scripts");
  res.status(200).json({ countries });
});

router.patch(
  "/select-countries",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.selectCountriesController
);

router.patch(
  "/create-workflow",
  verify,
  permittedRoles([Roles.ADMIN]),
  adminController.createWorkflowController
);

// router.post("/create-application", adminController.registerAgencyController);
// router.get("/list-applications", adminController.listApplicationsController);
// router.get("/:id/application", adminController.getOneApplicationController);
// router.get("/:studentId/documents", adminController.studentLoginController);
// router.get("/:id/document", adminController.studentLoginController);
// router.patch("/:id/application-status", adminController.studentLoginController);
// router.patch("/:id/document", adminController.studentLoginController);

module.exports = router;
