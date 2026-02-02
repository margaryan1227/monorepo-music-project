import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { NatsClientsModule } from '@music-monorepo/nats-clients';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: 'apps/api-gateway/.env'
    }),
    NatsClientsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
