import { ErrorStatus } from "../enums/error-constant";

export default class ApiErrorDto {
  success: boolean = false;
  statusCode: ErrorStatus;
  message: string;
  details?: Map<string, string>;
  timestamp: string = new Date().toISOString();

  constructor(statusCode: ErrorStatus, message: string, details: Map<string, string> = new Map()) {
    this.details = details;
    this.statusCode = statusCode;
    this.message = message;
  }
}
