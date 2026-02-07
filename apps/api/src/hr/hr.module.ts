import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JobsModule } from '../jobs/jobs.module';
import { AuditModule } from '../audit/audit.module';
import { Attendance, AttendanceSchema } from './schemas/attendance.schema';
import { Department, DepartmentSchema } from './schemas/department.schema';
import { Employee, EmployeeSchema } from './schemas/employee.schema';
import { LeaveRequest, LeaveRequestSchema } from './schemas/leave-request.schema';
import { PayrollRun, PayrollRunSchema } from './schemas/payroll-run.schema';
import { SalaryRule, SalaryRuleSchema } from './schemas/salary-rule.schema';
import { HrController } from './hr.controller';
import { HrService } from './hr.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Employee.name, schema: EmployeeSchema },
      { name: Department.name, schema: DepartmentSchema },
      { name: Attendance.name, schema: AttendanceSchema },
      { name: LeaveRequest.name, schema: LeaveRequestSchema },
      { name: PayrollRun.name, schema: PayrollRunSchema },
      { name: SalaryRule.name, schema: SalaryRuleSchema }
    ]),
    JobsModule,
    AuditModule
  ],
  controllers: [HrController],
  providers: [HrService]
})
export class HrModule {}
