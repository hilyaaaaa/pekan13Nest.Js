import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp(); const response = ctx.getResponse<Response>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const payload: any = exception instanceof HttpException ? exception.getResponse() : { message: 'Terjadi kesalahan pada server' };
    if (typeof payload === 'string') return response.status(status).json({ message: payload });
    return response.status(status).json({ statusCode: status, ...payload });
  }
}
