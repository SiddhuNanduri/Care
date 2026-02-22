import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('report-generation')
export class ReportGenerationProcessor extends WorkerHost {
  async process(job: Job): Promise<void> {
    console.info('[report-generation] processing', { id: job.id, name: job.name });
  }
}
