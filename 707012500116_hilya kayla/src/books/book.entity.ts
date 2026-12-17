import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Loan } from '../loans/loan.entity';
@Entity('books')
export class Book {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 200 }) title: string;
  @Column({ length: 150 }) author: string;
  @Column({ length: 150, nullable: true }) publisher: string;
  @Column({ type: 'int', nullable: true }) publication_year: number;
  @Column({ length: 100, nullable: true }) category: string;
  @Column({ type: 'text', nullable: true }) description: string;
  @Column({ length: 255, nullable: true }) cover: string;
  @OneToMany(() => Loan, loan => loan.book) loans: Loan[];
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
