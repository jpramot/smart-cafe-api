import { ErrorStatus } from "../enums/error-constant";
import CustomError from "./custom-error.error";

export default class Forbidden extends CustomError {
  statusCode: ErrorStatus = ErrorStatus.FORBIDDEN;

  constructor(message: string) {
    super(message);
  }
}
