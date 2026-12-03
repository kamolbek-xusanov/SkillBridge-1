import { Module } from '@nestjs/common';
import { AssessmentsController } from './assessments.controller';
import { AssessmentsService } from './assessments.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [AssessmentsController],
  providers: [AssessmentsService],
  imports: [PrismaModule]
})
export class AssessmentsModule {}
