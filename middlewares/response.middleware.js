import { NotFoundError, RequestError } from "../errors/index.js";

const responseMiddleware = (req, res, next) => {
  if (res.err) {
    const status =
      res.err instanceof NotFoundError
        ? 404
        : res.err instanceof RequestError
        ? 400
        : 500;
    res.status(status).json({ error: true, message: res.err.message });
  }

  res.status(200)
  res.data ? res.json(res.data) : res.end()
  next();
};

export { responseMiddleware };
