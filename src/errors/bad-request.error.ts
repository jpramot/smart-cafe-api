import { ErrorStatus } from "../enums/error-constant";
import CustomError from "./custom-error.error";

export default class BadRequest extends CustomError {
  statusCode: ErrorStatus = ErrorStatus.BAD_REQUEST;
  constructor(message: string) {
    super(message);
  }
}
