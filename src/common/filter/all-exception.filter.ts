import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : exception;

    const message =
      typeof exceptionResponse === 'string'
        ? [exceptionResponse]
        : (exceptionResponse.message as string[]) || ['Internal server error'];

    response.status(status).json({
      statusCode: status,
      error: exceptionResponse.error || 'Error',
      message,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
