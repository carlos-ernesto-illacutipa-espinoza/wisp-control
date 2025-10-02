import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDatabaseConfig } from './config/database.config';
import { EnvironmentVariables, validate } from './config/env.validation';
import { AuthModule } from './modules/auth/auth.module';
import { SedeOperativaModule } from './modules/sede-operativa/sede-operativa.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate,
      validationOptions: {
        allowUnknown: true,
        abortEarly: true,
      },
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService<EnvironmentVariables>) =>
        getDatabaseConfig(configService),
      inject: [ConfigService],
    }),
    SedeOperativaModule,
    AuthModule,
  ],
})
export class AppModule {}
