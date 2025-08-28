import { NextFunction, Request, Response } from "express";
import { ErrorStatus } from "../enums/error-constant";
import ApiErrorDto from "../dtos/api-error.dto";

export default function noResourceFound(_: Request, res: Response) {
  res
    .status(ErrorStatus.NOT_FOUND)
    .json(new ApiErrorDto(ErrorStatus.NOT_FOUND, "Resource not found"));
}
