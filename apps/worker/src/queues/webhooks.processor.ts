import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('webhooks')
export class WebhooksProcessor extends WorkerHost {
  async process(job: Job): Promise<void> {
    console.info('[webhooks] processing', { id: job.id, name: job.name });
  }
}
