import { ErrorStatus } from "../enums/error-constant";
import CustomError from "./custom-error.error";

export default class UnAuthorized extends CustomError {
  statusCode: ErrorStatus = ErrorStatus.UNAUTHORIZED;

  constructor(message: string) {
    super(message);
  }
}
