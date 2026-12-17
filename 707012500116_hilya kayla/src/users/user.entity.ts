import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Loan } from '../loans/loan.entity';
@Entity('users')
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 100 }) name: string;
  @Column({ unique: true, length: 150 }) email: string;
  @Column({ select: false }) password: string;
  @OneToMany(() => Loan, loan => loan.user) loans: Loan[];
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
