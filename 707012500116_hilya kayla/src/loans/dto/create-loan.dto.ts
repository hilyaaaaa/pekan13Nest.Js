import { IsInt, IsOptional, IsDateString, Min } from 'class-validator'; import { Type } from 'class-transformer';
export class CreateLoanDto { @Type(() => Number) @IsInt() @Min(1) book_id: number; @IsOptional() @IsDateString() borrow_date?: string; }
