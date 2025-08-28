import { ErrorStatus } from "../enums/error-constant";

export default abstract class CustomError extends Error {
  abstract statusCode: ErrorStatus;
  constructor(message: string) {
    super(message);
  }
}
