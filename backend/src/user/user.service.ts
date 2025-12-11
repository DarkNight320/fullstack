import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async findById(id: number) {
    return this.repo.findOneBy({ id });
  }

  async findByEmail(email: string) {
    return this.repo.findOneBy({ email });
  }

  async findOrCreateByGoogle(sub: string, email: string, name: string) {
    let user = await this.repo.findOneBy({ googleSub: sub });
    if (!user) {
      // try by email
      user = await this.repo.findOneBy({ email });
    }
    if (!user) {
      user = this.repo.create({ googleSub: sub, email, name });
      await this.repo.save(user);
      return user;
    }
    // update googleSub if missing
    if (!user.googleSub) {
      user.googleSub = sub;
      await this.repo.save(user);
    }
    return user;
  }

  async updateProfile(id: number, data: Partial<User>) {
    await this.repo.update({ id }, data);
    return this.findById(id);
  }
}
