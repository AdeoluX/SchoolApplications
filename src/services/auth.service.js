const httpStatus = require("http-status");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/tokenManagement");
const { abortIf } = require("../utils/responder");
const { userDTO } = require("../DTOs/user.dto");
const genericRepo = require("../dbservices");

const registerAgency = async ({
  agencyName,
  email,
  password,
  confirmPassword,
}) => {
  const check = await genericRepo
    .setOptions("User", {
      condition: { email },
    })
    .findOne();
  abortIf(check, httpStatus.BAD_REQUEST, "Email Already Exists");
  abortIf(
    password !== confirmPassword,
    httpStatus.BAD_REQUEST,
    "Passwords must match"
  );
  //create agency
  let agency = await genericRepo
    .setOptions("Agency", {
      data: { name: agencyName },
    })
    .create();
  abortIf(agency == null, httpStatus.BAD_REQUEST, "Unable to create Agency");
  //create user
  const salt = await bcrypt.genSalt(10);
  const enc_password = await bcrypt.hash(password, salt);
  let user = await genericRepo
    .setOptions("User", {
      data: {
        email,
        role: "admin",
        agencyId: agency._id,
        passwordHash: enc_password,
      },
    })
    .create();
  abortIf(user == null, httpStatus.BAD_REQUEST, "Unable to create User");
  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
    agencyId: agency._id,
  });
  return { ...user.toJSON(), token };
};

const login = async (email, password) => {
  const user = await genericRepo
    .setOptions("User", {
      condition: { email },
    })
    .findOne();
  abortIf(!user, httpStatus.BAD_REQUEST, "Invalid Credentials");
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  abortIf(!isMatch, httpStatus.BAD_REQUEST, "Invalid Credentials");
  const token = generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
    agencyId: user.agencyId,
  });
  return { ...user.toJSON(), token };
};

const studentRegister = async ({
  firstname,
  lastname,
  email,
  phone,
  address,
  password,
  confirmPassword,
}) => {
  const check = await genericRepo
    .setOptions("Student", {
      condition: { email },
    })
    .findOne();
  abortIf(check, httpStatus.BAD_REQUEST, "Email Already Exists");
  abortIf(
    password !== confirmPassword,
    httpStatus.BAD_REQUEST,
    "Passwords must match"
  );
  const salt = await bcrypt.genSalt(10);
  const enc_password = await bcrypt.hash(password, salt);
  let student = await genericRepo
    .setOptions("Student", {
      data: {
        firstname,
        lastname,
        email,
        phone,
        address,
        password: enc_password,
      },
    })
    .create();
  abortIf(student == null, httpStatus.BAD_REQUEST, "Unable to create Student");
  const token = generateToken({
    id: student.id,
    email: student.email,
    role: "student",
  });
  return { ...student.toJSON(), token };
};

const studentLogin = async (email, password) => {
  const student = await genericRepo
    .setOptions("Student", {
      condition: { email },
    })
    .findOne();
  abortIf(!student, httpStatus.BAD_REQUEST, "Invalid Credentials");
  const isMatch = await bcrypt.compare(password, student.password);
  abortIf(!isMatch, httpStatus.BAD_REQUEST, "Invalid Credentials");
  const token = generateToken({
    id: student.id,
    email: student.email,
    role: "student",
  });
  return { ...student.toJSON(), token };
};

module.exports = {
  registerAgency,
  login,
  studentRegister,
  studentLogin,
};
