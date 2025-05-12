import { FIGHT } from "../models/fight.js";
import { validateDataShape } from "../helpers/validation/index.js"
import { errorMessages, RequestError } from "../errors/index.js"
import { fighterService } from "../services/fighterService.js"

const { id, ...shape} = FIGHT;

export const createFightValid = (req, res, next) => {
  let err;

  if (!validateDataShape(req.body, shape)) {
    err = new RequestError(errorMessages.dataShapeError);
  }

  if (!err && !validateIds(req.body)) {
    err = new RequestError(errorMessages.invalidUuid);
  }

  if (!err && !validateLog(req.body)) {
    err = new RequestError(errorMessages.fightLogError)
  }

  if(err) {
    res.err = err;
  }

  next();
}

const validateLog = ({ log }) => {
  return Array.isArray(log) && log.length
}

const validateIds = ({ fighter1, fighter2 }) => {
  let isValid = true; 

  try {
    fighterService.searchFighter({ id: fighter1 });
    fighterService.searchFighter({ id: fighter2 });
  } catch {
    isValid = false;
  }

  return isValid;
}