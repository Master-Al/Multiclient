import { IsString } from 'class-validator';

export class AssignPlanDto {
  @IsString()
  tenantId!: string;

  @IsString()
  planId!: string;
}
