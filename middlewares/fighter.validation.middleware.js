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
  let err;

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

  if (!err && defense && !validateDefense(body)) {
    err = new RequestError(errorMessages.defenseError);
  }

  if (!err && health && !validateHealth(body)) {
    err = new RequestError(errorMessages.healthError);
  }

  if (err) {
    res.err = err;
  }

  next();
};

const validateHealth = ({ health }) => {
  const minHealth = 80;
  const maxHealth = 120;

  return !isNaN(health) && health >= minHealth && health <= maxHealth;
};

const validateDefense = ({ defense }) => {
  const minDefense = 1;
  const maxDefense = 10;

  return !isNaN(defense) && defense >= minDefense && defense <= maxDefense;
};

const validatePower = ({ power }) => {
  const minPower = 1;
  const maxPower = 100;

  return !isNaN(power) && power >= minPower && power <= maxPower;
};

export { createFighterValid, updateFighterValid };
