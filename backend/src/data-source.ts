import { DataSource } from 'typeorm';
import { User } from './user/user.entity';

export default new DataSource({
  type: 'sqlite',
  database: process.env.DATABASE_FILE || 'data/sqlite.db',
  entities: [User],
  synchronize: true,
});
