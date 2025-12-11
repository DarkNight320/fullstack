import { Body, Controller, HttpCode, Post, Res } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';
import { Response } from 'express';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';

class LoginDto {
  idToken: string;
}

@Controller('auth')
export class AuthController {
  private client: OAuth2Client;
  constructor(private userService: UserService, private jwtService: JwtService) {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    this.client = new OAuth2Client(clientId);
  }

  @Post('login/google')
  @HttpCode(200)
  async loginWithGoogle(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response) {
    if (!body?.idToken) {
      return { ok: false, error: 'idToken required' };
    }

    const ticket = await this.client.verifyIdToken({ idToken: body.idToken, audience: process.env.GOOGLE_CLIENT_ID });
    const payload = ticket.getPayload();
    if (!payload) return { ok: false, error: 'invalid token' };

    const email = payload.email || '';
    const name = payload.name || '';
    const sub = payload.sub;

    const user = await this.userService.findOrCreateByGoogle(sub, email, name);

    const token = this.jwtService.sign({ userId: user.id });

    // set HttpOnly cookie
    res.cookie('jid', token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: 'lax' });
    return { ok: true };
  }
}
