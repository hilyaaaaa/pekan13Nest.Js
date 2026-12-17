import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'; import { InjectRepository } from '@nestjs/typeorm'; import { Repository } from 'typeorm'; import * as bcrypt from 'bcryptjs'; import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity'; import { RegisterDto } from './dto/register.dto'; import { LoginDto } from './dto/login.dto';
@Injectable() export class AuthService {
 constructor(@InjectRepository(User) private users: Repository<User>, private jwt: JwtService) {}
 async register(dto: RegisterDto) { if (await this.users.findOne({ where: { email: dto.email } })) throw new ConflictException('Email sudah terdaftar'); const user = this.users.create({ name: dto.name, email: dto.email, password: await bcrypt.hash(dto.password, 10) }); const saved = await this.users.save(user); return { message: 'Registrasi berhasil', user: this.safeUser(saved) }; }
 async login(dto: LoginDto) { const user = await this.users.createQueryBuilder('user').addSelect('user.password').where('user.email = :email', { email: dto.email }).getOne(); if (!user || !(await bcrypt.compare(dto.password, user.password))) throw new UnauthorizedException('Email atau password salah'); const access_token = await this.jwt.signAsync({ sub: user.id, email: user.email }); return { message: 'Login berhasil', access_token, token_type: 'Bearer', user: this.safeUser(user) }; }
 async me(payload: any) { const user = await this.users.findOne({ where: { id: Number(payload.sub) } }); if (!user) throw new UnauthorizedException('Pengguna tidak ditemukan'); return { user: this.safeUser(user) }; }
 logout() { return { message: 'Logout berhasil. Hapus token dari sisi aplikasi.' }; }
 private safeUser(user: User) { return { id: user.id, name: user.name, email: user.email, created_at: user.created_at }; }
}
