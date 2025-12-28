const httpStatus = require("http-status");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/tokenManagement");
const { abortIf } = require("../utils/responder");
const { userDTO } = require("../DTOs/user.dto");
const genericRepo = require("../dbservices");

const createStaff = async ({ email, role, auth, firstName, lastName }) => {
  // Check if user already exists
  const check = await genericRepo
    .setOptions("User", {
      condition: { email },
    })
    .findOne();
  abortIf(check, httpStatus.BAD_REQUEST, "Email Already Exists");

  // Generate a temporary password
  const tempPassword = Math.random().toString(36).slice(-8);

  // Hash the temporary password
  const salt = await bcrypt.genSalt(10);
  const enc_password = await bcrypt.hash(tempPassword, salt);

  // Create user
  let user = await genericRepo
    .setOptions("User", {
      data: {
        email,
        role,
        agencyId: auth.agencyId,
        passwordHash: enc_password,
        firstName,
        lastName,
      },
    })
    .create();
  abortIf(user == null, httpStatus.BAD_REQUEST, "Unable to create User");

  //send email notification

  return { ...user.toJSON(), tempPassword };
};

const listUsers = async (agencyId) => {
  const users = await genericRepo
    .setOptions("User", {
      condition: { agencyId },
    })
    .findAll();
  return users.map((user) => userDTO(user));
};

const getOneUser = async (id, auth) => {
  const user = await genericRepo
    .setOptions("User", {
      condition: { _id: id, agencyId: auth.agencyId },
    })
    .findOne();
  abortIf(!user, httpStatus.NOT_FOUND, "User not found");
  return userDTO(user);
};

const updateUser = async (id, updateData, auth) => {
  const user = await genericRepo
    .setOptions("User", {
      condition: { _id: id, agencyId: auth.agencyId },
      changes: updateData,
    })
    .update();
  abortIf(!user, httpStatus.NOT_FOUND, "User not found");
  return userDTO(user);
};

const createDocument = async (agencyId, docData) => {
  // Implementation for creating a document associated with the agency
  // This is a placeholder function and should be implemented as per requirements
  const validFormats = ["pdf", "png", "jpeg"];
  abortIf(
    docData.documentFormat &&
      !docData.documentFormat.every((format) => validFormats.includes(format)),
    httpStatus.BAD_REQUEST,
    "Invalid document format"
  );
  const document = await genericRepo
    .setOptions("DocumentType", {
      data: { ...docData, agencyId },
    })
    .create();
  abortIf(!document, httpStatus.BAD_REQUEST, "Unable to create Document");
  return document;
};

const listDocumentTypes = async (agencyId) => {
  const docTypes = await genericRepo
    .setOptions("DocumentType", {
      condition: { agencyId },
    })
    .findAll();
  return docTypes;
};

const selectCountries = async (agencyId, countries) => {
  const agency = await genericRepo
    .setOptions("Agency", {
      condition: { _id: agencyId },
      changes: countries,
    })
    .update();
  abortIf(!agency, httpStatus.NOT_FOUND, "Agency not found");
  return agency;
};

const createWorkflow = async (agencyId, workflowData) => {
  // find agency and update its workflows
  const agency = await genericRepo
    .setOptions("Agency", {
      condition: { _id: agencyId },
      changes: { $push: { workflowSettings: workflowData } },
    })
    .update();
  abortIf(!agency, httpStatus.NOT_FOUND, "Agency not found");
  return agency;
};

module.exports = {
  createStaff,
  listUsers,
  getOneUser,
  updateUser,
  createDocument,
  listDocumentTypes,
  selectCountries,
  createWorkflow,
};
