import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import morgan from 'morgan';

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = morgan(
    ':method :url :status :res[content-length] - :response-time ms req_id=:req[x-request-id]',
  );

  use(req: Request, res: Response, next: NextFunction): void {
    this.logger(req, res, next);
  }
}
