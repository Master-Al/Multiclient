import { Body, Controller, Get, Param, Post, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { RequireModules } from '../common/decorators/modules.decorator';
import { RequirePermissions } from '../common/decorators/permissions.decorator';
import { Tenant } from '../common/decorators/tenant.decorator';
import { HrService } from './hr.service';

@Controller('hr')
@RequireModules('hr')
export class HrController {
  constructor(private hrService: HrService) {}

  @Get('employees')
  @RequirePermissions('hr.read')
  listEmployees(@Tenant() tenant: any) {
    return this.hrService.listEmployees(tenant.tenantId);
  }

  @Post('employees')
  @RequirePermissions('hr.manage')
  createEmployee(@Tenant() tenant: any, @Body() body: any) {
    return this.hrService.createEmployee(tenant.tenantId, body);
  }

  @Get('departments')
  @RequirePermissions('hr.read')
  listDepartments(@Tenant() tenant: any) {
    return this.hrService.listDepartments(tenant.tenantId);
  }

  @Post('departments')
  @RequirePermissions('hr.manage')
  createDepartment(@Tenant() tenant: any, @Body() body: any) {
    return this.hrService.createDepartment(tenant.tenantId, body);
  }

  @Get('attendance')
  @RequirePermissions('hr.read')
  listAttendance(@Tenant() tenant: any) {
    return this.hrService.listAttendance(tenant.tenantId);
  }

  @Post('attendance')
  @RequirePermissions('hr.manage')
  markAttendance(@Tenant() tenant: any, @Body() body: any) {
    return this.hrService.markAttendance(tenant.tenantId, body);
  }

  @Get('leave')
  @RequirePermissions('hr.read')
  listLeaves(@Tenant() tenant: any) {
    return this.hrService.listLeaves(tenant.tenantId);
  }

  @Post('leave')
  @RequirePermissions('hr.manage')
  requestLeave(@Tenant() tenant: any, @Body() body: any) {
    return this.hrService.requestLeave(tenant.tenantId, body);
  }

  @Post('leave/:id/approve')
  @RequirePermissions('hr.manage')
  approveLeave(@Tenant() tenant: any, @Param('id') id: string) {
    return this.hrService.approveLeave(tenant.tenantId, id, 'approved');
  }

  @Post('leave/:id/reject')
  @RequirePermissions('hr.manage')
  rejectLeave(@Tenant() tenant: any, @Param('id') id: string) {
    return this.hrService.approveLeave(tenant.tenantId, id, 'rejected');
  }

  @Get('salary-rules')
  @RequirePermissions('hr.manage')
  listRules(@Tenant() tenant: any) {
    return this.hrService.listSalaryRules(tenant.tenantId);
  }

  @Post('salary-rules')
  @RequirePermissions('hr.manage')
  createRule(@Tenant() tenant: any, @Body() body: any) {
    return this.hrService.createSalaryRule(tenant.tenantId, body);
  }

  @Get('payroll')
  @RequirePermissions('hr.read')
  listPayroll(@Tenant() tenant: any) {
    return this.hrService.listPayrollRuns(tenant.tenantId);
  }

  @Post('payroll/run')
  @RequirePermissions('hr.manage')
  runPayroll(@Tenant() tenant: any, @Body() body: { period: string }) {
    return this.hrService.runPayroll(tenant.tenantId, body.period);
  }

  @Post('payroll/:id/approve')
  @RequirePermissions('hr.manage')
  approvePayroll(@Tenant() tenant: any, @Param('id') id: string) {
    return this.hrService.approvePayroll(tenant.tenantId, id);
  }

  @Get('payroll/:employeeId/payslip')
  @RequirePermissions('hr.read')
  async generatePayslip(
    @Tenant() tenant: any,
    @Param('employeeId') employeeId: string,
    @Query('period') period: string,
    @Res() res: Response
  ) {
    const pdf = await this.hrService.generatePayslip(tenant.tenantId, employeeId, period || 'current');
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename=\"payslip.pdf\"');
    res.send(pdf);
  }
}
