import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { KeyModule } from './modules/exchange_key/key.module';
import { BinanceModule } from './modules/binance_future/binance.module';
import { AccountPorfolioModule } from './modules/account_porfolio/account.module';
import { StatisticModule } from './modules/statistics/statistics.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Cho phép dùng ở bất kỳ đâu mà không cần import lại
      envFilePath: '.env', // mặc định là `.env`
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '5432'),
      username: process.env.DB_USER,
      password: process.env.DB_PASS?.toString(),
      database: process.env.DB_NAME,
      entities: [__dirname + '/entities/*{.ts,.js}'],
      synchronize: true,
    }),
    AuthModule,
    KeyModule,
    BinanceModule,
    AccountPorfolioModule,
    StatisticModule
  ],
  controllers: [AppController],
  providers: [AppService, JwtService],
})
export class AppModule { }
