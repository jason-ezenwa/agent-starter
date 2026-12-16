import { Controller, Get } from '@nestjs/common';
import { Public } from '@thallesp/nestjs-better-auth';
import type { HealthCheckResponse } from './app.types';

@Controller()
export class AppController {
  @Public()
  @Get('health')
  healthCheck(): HealthCheckResponse {
    return { status: 'ok' };
  }
}
