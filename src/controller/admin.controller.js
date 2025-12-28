const catchAsync = require("../utils/catchAsync");
const {
  adminService: {
    createStaff,
    updateUser,
    getOneUser,
    listUsers,
    createDocument,
    listDocumentTypes,
    selectCountries,
  },
} = require("../services");
const { successResponse, abortIf } = require("../utils/responder");
const httpStatus = require("http-status");

const createStaffController = catchAsync(async (req, res, next) => {
  const create = await createStaff({ ...req.body, auth: req.auth });
  return successResponse(res, create);
});

const updateStaffController = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const update = await updateUser(id, { ...req.body }, { ...req.auth });
  return successResponse(res, update);
});

const getOneUserController = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const user = await getOneUser(id, req.auth);
  return successResponse(res, user);
});

const listUsersController = catchAsync(async (req, res, next) => {
  const { agencyId } = req.auth;
  const users = await listUsers(agencyId);
  return successResponse(res, users);
});

const createDocumentController = catchAsync(async (req, res, next) => {
  // Implementation for creating a document goes here
  const { agencyId } = req.auth;
  const docType = await createDocument(agencyId, req.body);
  return successResponse(res, docType);
});

const listDocumentTypesController = catchAsync(async (req, res, next) => {
  const { agencyId } = req.auth;
  const docTypes = await listDocumentTypes(agencyId);
  return successResponse(res, docTypes);
});

const selectCountriesController = catchAsync(async (req, res, next) => {
  const { agencyId } = req.auth;
  const countries = req.body;
  const agency = await selectCountries(agencyId, countries);
  return successResponse(res, agency);
});

const createWorkflowController = catchAsync(async (req, res, next) => {
  // Implementation for creating a workflow goes here
  // This is a placeholder function and should be implemented as per requirements
  const { agencyId } = req.auth;
  const workflow = req.body;
  const agency = await createWorkflow(agencyId, workflow);
  return successResponse(res, { message: "Workflow created successfully" });
});

module.exports = {
  createStaffController,
  updateStaffController,
  getOneUserController,
  listUsersController,
  createDocumentController,
  listDocumentTypesController,
  selectCountriesController,
  createWorkflowController,
};
