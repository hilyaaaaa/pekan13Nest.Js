import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Loan } from './loan.entity';
import { Book } from '../books/book.entity';
import { LoansController } from './loans.controller';
import { LoansService } from './loans.service';
import { JwtAuthGuard } from '../common/jwt-auth.guard';

@Module({
  imports: [
    TypeOrmModule.forFeature([Loan, Book]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'development_secret_change_me',
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
    }),
  ],
  controllers: [LoansController],
  providers: [LoansService, JwtAuthGuard],
})
export class LoansModule {}
