import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, nullable: true })
  googleSub: string | null;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  name: string;
}
