import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity'; import { Book } from '../books/book.entity';
@Entity('loans')
export class Loan {
  @PrimaryGeneratedColumn() id: number;
  @Column() user_id: number;
  @Column() book_id: number;
  @Column({ type: 'date' }) borrow_date: string;
  @Column({ type: 'date', nullable: true }) return_date: string;
  @Column({ length: 30, default: 'Dipinjam' }) status: string;
  @ManyToOne(() => User, user => user.loans, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
  @ManyToOne(() => Book, book => book.loans, { onDelete: 'RESTRICT' }) @JoinColumn({ name: 'book_id' }) book: Book;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
