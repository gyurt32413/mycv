import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from 'src/users/user.entity';

@Entity()
export class Report {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  price!: number;

  @Column()
  make!: string;

  @Column()
  model!: string;

  @Column()
  year!: number;

  @Column()
  lng!: number;

  @Column()
  lat!: number;

  @Column()
  mileage!: number;

  @Column({ default: false })
  approved!: boolean;

  // 使用 function 是用來解決循環相依的問題，因為 User 和 Report 是循環相依的，TypeORM 會在初始化時找不到 User，所以會報錯。
  // () => User 是一個函式，decorator 執行時只把函式存起來，還不會去讀取 User。之後 TypeORM 初始化、建立 metadata 時才呼叫這個函式，那時兩個檔案都已經載入完，User 已經有值了。
  @ManyToOne(() => User, (user) => user.reports)
  user!: User;
}
