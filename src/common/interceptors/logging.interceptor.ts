import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const method = request.method;
    const url = request.url;
    const body = request.body as Record<string, unknown> | undefined;
    const query = request.query as Record<string, unknown>;
    const userAgent = request.get('User-Agent') ?? '';
    const ip = request.ip ?? request.connection.remoteAddress;

    const now = Date.now();

    // Log de request entrante
    this.logger.log(`🚀 ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}`);

    // Log del body solo en desarrollo y si no es login
    if (
      process.env.NODE_ENV === 'development' &&
      Object.keys(body ?? {}).length > 0 &&
      !url.includes('/auth/login')
    ) {
      this.logger.debug(`📝 Request Body: ${JSON.stringify(body)}`);
    }

    // Log de query parameters
    if (Object.keys(query ?? {}).length > 0) {
      this.logger.debug(`🔍 Query Params: ${JSON.stringify(query)}`);
    }

    return next.handle().pipe(
      tap(() => {
        const { statusCode } = response;
        const contentLength = response.get('content-length') ?? '0';
        const delay = Date.now() - now;

        // Determinar emoji según el status code
        let emoji = '✅';
        if (statusCode >= 400 && statusCode < 500) emoji = '⚠️';
        if (statusCode >= 500) emoji = '❌';

        this.logger.log(
          `${emoji} ${method} ${url} - ${statusCode} - ${contentLength} bytes - ${delay}ms`,
        );
      }),
    );
  }
}
