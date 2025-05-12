import { FIGHTER } from "../models/fighter.js";
import {
  validateDataShape,
  validateEntityKeys,
} from "../helpers/validation/index.js";
import { errorMessages, RequestError } from "../errors/index.js";

const { id, ...fighterProps } = FIGHTER;
const { health, ...healthlessProps } = fighterProps;

const createFighterValid = (req, res, next) => {
  const { body } = req;
  const shape = body?.health ? fighterProps : healthlessProps;
  let err = "";
  if (!validateDataShape(body, shape)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && body?.health && !validateHealth(body)) {
    err = new RequestError(errorMessages.healthError);
  }

  if (!err && !validatePower(body)) {
    err = new RequestError(errorMessages.powerError);
  }

  if (!err && !validateDefense(body)) {
    err = new RequestError(errorMessages.defenseError);
  }

  if (err) {
    res.err = err;
  }

  next();
};

const updateFighterValid = (req, res, next) => {
  const { body } = req;
  const { power, defense, health } = body;
  let err = "";

  if (!validateEntityKeys(body, fighterProps)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && power && !validatePower(body)) {
    err = new RequestError(errorMessages.powerError);
  }

  if (!err && defense && !validateDefense(defense)) {
    err = new RequestError(errorMessages.defenseError);
  }

  if (!err && health && !validateHealth(body, true)) {
    err = new RequestError(errorMessages.healthError);
  }

  if (err) {
    res.err = err;
  }

  next();
};

const validateHealth = ({ health }, update) => {
  return !isNaN(health) && health >= 80 && health <= 120;
};

const validateDefense = ({ defense }) => {
  return !isNaN(defense) && defense >= 1 && defense <= 10;
};

const validatePower = ({ power }) => {
  return !isNaN(power) && power >= 1 && power <= 100;
};

export { createFighterValid, updateFighterValid };
