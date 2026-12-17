import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwt: JwtService) {}
  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest(); const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) throw new UnauthorizedException('Token tidak ditemukan');
    try { req.user = await this.jwt.verifyAsync(header.slice(7)); return true; }
    catch { throw new UnauthorizedException('Token tidak valid atau kedaluwarsa'); }
  }
}
