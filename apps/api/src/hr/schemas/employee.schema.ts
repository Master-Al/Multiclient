import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EmployeeDocument = Employee & Document;

@Schema({ timestamps: true })
export class Employee {
  @Prop({ required: true, index: true })
  tenantId!: string;

  @Prop({ required: true })
  fullName!: string;

  @Prop({ required: true, unique: true })
  employeeCode!: string;

  @Prop()
  departmentId?: string;

  @Prop({ default: 'active' })
  status!: 'active' | 'inactive' | 'terminated';

  @Prop({ type: Date })
  hireDate?: Date;

  @Prop({ type: Object, default: {} })
  payrollProfile!: {
    baseSalary?: number;
    taxCode?: string;
  };
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);
EmployeeSchema.index({ tenantId: 1, employeeCode: 1 }, { unique: true });
