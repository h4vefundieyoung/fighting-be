import { Router } from "express";
import { fightService } from "../services/fightService.js";
import { responseMiddleware } from "../middlewares/response.middleware.js";
import { createFightValid } from "../middlewares/fights.validation.middleware.js";

const router = Router();

router.get(
  "/",
  (_, res, next) => {
    try {
      res.data = fightService.getAllFights();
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
      res.data = fightService.searchFight({ id: req.params.id });
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

router.post(
  "/",
  createFightValid,
  (req, res, next) => {
    if (!res.err) {
      try {
        fightService.addFight(req.body);
      } catch (err) {
        res.err = err;
      }
    }

    next();
  },
  responseMiddleware
);

router.delete(
  "/:id",
  (req, res, next) => {
    try {
      fightService.deleteFight(req.params.id);
    } catch (err) {
      res.err = err;
    }

    next();
  },
  responseMiddleware
);

export { router };
