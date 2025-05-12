import { USER } from "../models/user.js";
import { RequestError, errorMessages } from "../errors/index.js";
import { validateDataShape, validateEntityKeys } from "../helpers/validation/index.js";

const { id, ...userProps } = USER;

const createUserValid = (req, res, next) => {
  const { body } = req;
  const { password, email, phone } = body;
  let err = "";

  if (!validateDataShape(body, userProps)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && !validateEmail(email)) {
    err = new RequestError(errorMessages.emailError);
  }

  if (!err && !validatePassword(password)) {
    err = new RequestError(errorMessages.passError);
  }

  if (!err && !validatePhone(phone)) {
    err = new RequestError(errorMessages.phoneError);
  }

  if (err) {
    res.err = err;
  }

  next();
};

const updateUserValid = (req, res, next) => {
  const { body } = req;
  const { phone, email, password } = body;
  let err = "";

  if (!validateEntityKeys(body, userProps)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && email && !validateEmail(email)) {
    err = new RequestError(errorMessages.emailError);
  }

  if (!err && password && !validatePassword(password)) {
    err = new RequestError(errorMessages.passError);
  }

  if (!err && phone && !validatePhone(phone)) {
    err = new RequestError(errorMessages.phoneError);
  }

  if (err) {
    res.err = err;
  }

  next();
};

const validatePhone = (phone) => {
  const regExp = /^\+380\d{9}$/;
  return typeof phone === "string" && regExp.test(phone);
};

const validateEmail = (email) => {
  const regExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;
  return typeof email === "string" && regExp.test(email);
};

const validatePassword = (pass) => {
  return typeof pass === "string" && pass.length >= 4;
};

export { createUserValid, updateUserValid };
