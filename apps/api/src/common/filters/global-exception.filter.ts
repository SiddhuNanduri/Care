import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;
    const status = isHttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      isHttpException && typeof exception.getResponse() === 'object'
        ? (exception.getResponse() as { message?: string }).message ?? exception.message
        : 'Internal server error';

    response.status(status).json({
      success: false,
      error: {
        code: status,
        message,
      },
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
