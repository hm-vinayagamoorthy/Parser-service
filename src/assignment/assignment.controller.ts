import { Controller, Post, Body } from '@nestjs/common';
import { AssignmentService } from './assignment.service';

@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  @Post()
  async generateAssignments(@Body() body: { employees: any[], previousAssignments: any[] }) {
    return this.assignmentService.createAssignments(body.employees, body.previousAssignments);
  }
}
