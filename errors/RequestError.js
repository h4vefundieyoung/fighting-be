export class RequestError extends Error {
  constructor(message = "Wrong request") {
    super(message);
  }
}
