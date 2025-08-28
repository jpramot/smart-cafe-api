import { ErrorStatus } from "../enums/error-constant";
import CustomError from "./custom-error.error";

export default class NotFound extends CustomError {
  statusCode: ErrorStatus = ErrorStatus.NOT_FOUND;
  constructor(resource: string, field: string, value: string) {
    const message = `${resource} with ${field} ${value} not found`;
    super(message);
  }
}
