export interface FieldError {
  field: string;
  message: string;
}

export class AppError extends Error {
  constructor(
    message: string = "Internal Server Error",
    public statusCode: number = 500,
    public errors?: FieldError[],
  ) {
    super(message);
    this.name = "AppError"; // on error it will shown as AppError
  }
}
