import { IsEmail, IsOptional, IsString, Matches } from 'class-validator';

export class CreateTenantDto {
  @IsString()
  name!: string;

  @IsString()
  @Matches(/^[a-z0-9-]+$/)
  slug!: string;

  @IsOptional()
  @IsEmail()
  ownerEmail?: string;

  @IsOptional()
  @IsString()
  defaultTimezone?: string;
}
