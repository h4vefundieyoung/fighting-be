import { Router } from "express";
import { fighterService } from "../services/fighterService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";
import {
  createFighterValid,
  updateFighterValid,
} from "../middlewares/fighter.validation.middleware.js";

const router = Router();

router.get(
  "/",
  (_, res, next) => {
    try {
      const fighters = fighterService.getAllFighters();
      res.data = fighters;
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.get(
  "/:id",
  (req, res, next) => {
    try {
      const { id } = req.params;
      const fighter = fighterService.searchFighter({ id });
      res.data = fighter;
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.post(
  "/",
  createFighterValid,
  (req, res, next) => {
    if (!res.err) {
      try {
        const { body } = req;
        fighterService.addFighter(body);
      } catch (err) {
        res.err = err;
      }
    }

    next();
  },
  responseMiddleware
);

router.patch(
  "/:id",
  updateFighterValid,
  (req, res, next) => {
    if (!res.err) {
      try {
        const { body, params } = req;
        const { id } = params;
        fighterService.updateFighter(id, body);
      } catch (err) {
        res.err = err;
      }
    }

    next();
  },
  responseMiddleware
);

router.delete("/:id", (req, res, next) => {
    try {
      const { id } = req.params;
      fighterService.deleteFighter(id);
    } catch (err) {
      res.err = err;
    }

    next();
}, responseMiddleware);

export { router };
