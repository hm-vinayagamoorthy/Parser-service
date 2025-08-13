import { Module } from '@nestjs/common';
import { CoreModule } from './core/core.module';
import { AssignmentModule } from './assignment/assignment.module'

@Module({
  imports: [CoreModule, AssignmentModule],
})
export class AppModule {}
