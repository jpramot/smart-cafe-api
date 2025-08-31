import { ErrorStatus } from "../enums/error-constant";
import CustomError from "./custom-error.error";

export default class InvalidArgument extends CustomError {
  statusCode: ErrorStatus = ErrorStatus.BAD_REQUEST;
  private details: Record<string, string>;

  constructor(message: string, details: Record<string, string>) {
    super(message);
    this.details = details;
  }

  public getDetails(): Record<string, string> {
    return this.details;
  }
}
