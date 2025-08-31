import { NextFunction, Request, Response } from "express";
import BadRequest from "../errors/bad-request.error";
import ApiErrorDto from "../dtos/api-error.dto";
import NotFound from "../errors/not-found.error";
import { ErrorStatus } from "../enums/error-constant";
import InvalidArgument from "../errors/invalid-argument.error";
import UnAuthorized from "../errors/un-authorize.error";
import Forbidden from "../errors/forbidden.error";

export default function errorMiddleware(
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.log("error: ", error);
  if (error instanceof BadRequest) {
    res.status(error.statusCode).json(new ApiErrorDto(error.statusCode, error.message));
  } else if (error instanceof NotFound) {
    res.status(error.statusCode).json(new ApiErrorDto(error.statusCode, error.message));
  } else if (error instanceof InvalidArgument) {
    res
      .status(error.statusCode)
      .json(new ApiErrorDto(error.statusCode, error.message, error.getDetails()));
  } else if (error instanceof UnAuthorized) {
    res.status(error.statusCode).json(new ApiErrorDto(error.statusCode, error.message));
  } else if (error instanceof Forbidden) {
    res.status(error.statusCode).json(new ApiErrorDto(error.statusCode, error.message));
  } else {
    res
      .status(ErrorStatus.SERVER_ERROR)
      .json(new ApiErrorDto(ErrorStatus.SERVER_ERROR, error.message));
  }
}
