import type { Response } from "express";
import type { ApiResponseBase } from "../types/api";

export function ok<T>(res: Response, data: T, message = "OK", status = 200) {
  const body: ApiResponseBase<T> = {
    success: true,
    message,
    response_code: status,
    data,
  };
  return res.status(status).json(body);
}

export function created<T>(res: Response, data: T, message = "Created") {
  const body: ApiResponseBase<T> = {
    success: true,
    message,
    response_code: 201,
    data,
  };
  return res.status(201).json(body);
}

export function noContent(res: Response, message = "No Content") {
  const body: ApiResponseBase<null> = {
    success: true,
    message,
    response_code: 204,
    data: null,
  };
  return res.status(200).json(body);
}

export function fail(
  res: Response,
  message = "Bad Request",
  status = 400,
  data: unknown = null
) {
  const body: ApiResponseBase<any> = {
    success: false,
    message,
    response_code: status,
    data: data as any,
  };
  return res.status(status).json(body);
}
