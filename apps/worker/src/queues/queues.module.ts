import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';

import { NotificationsProcessor } from './notifications.processor';
import { ReportGenerationProcessor } from './report-generation.processor';
import { WebhooksProcessor } from './webhooks.processor';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'notifications' },
      { name: 'webhooks' },
      { name: 'report-generation' },
    ),
  ],
  providers: [NotificationsProcessor, WebhooksProcessor, ReportGenerationProcessor],
})
export class QueuesModule {}
