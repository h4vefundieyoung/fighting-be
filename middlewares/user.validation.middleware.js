import { USER } from "../models/user.js";
import { RequestError } from "../errors/index.js";

const { id, ...userProps } = USER;

const errorMessages = {
  dataShapeError: "Wrong data shape",
  emailError: "Gmail required",
  passError: "Min pass length is 4",
  phoneError: "Wrong phone format",
};

const createUserValid = (req, res, next) => {
  const { body } = req;
  const { password, email, phone } = body;
  let err = "";

  if (!validateDataShape(body)) {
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

  if (!validateEntityKeys(body)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && email && !validateEmail(email)) {
    err = new RequestError(errorMessages.emailError);
  }

  if (!err && password && !validatePassword(password)) {
    err = new RequestError(errorMessages.passError);
  }

  if (!err && phone && !validatePhone(phone)) {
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

const validateEntityKeys = (requestBody) => {
  const keys = Object.keys(requestBody);
  return keys.length && keys.every((key) => key in userProps);
};

const validateDataShape = (requestBody) => {
  const entityKeys = Object.keys(userProps);
  const requestBodyKeys = Object.keys(requestBody);
  const bodyHasData = entityKeys.every(
    (key) => key in requestBody && requestBody[key]
  );
  const isValid = bodyHasData && requestBodyKeys.length === entityKeys.length;

  return isValid;
};

export { createUserValid, updateUserValid };
