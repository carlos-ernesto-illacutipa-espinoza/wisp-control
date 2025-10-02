import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Usuario } from './entities/usuario.entity';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';

@Module({
  controllers: [AuthController, UsuarioController],
  providers: [AuthService, UsuarioService, JwtStrategy],
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([Usuario]),

    // Configuración mejorada de Passport
    PassportModule.register({
      defaultStrategy: 'jwt',
      session: false, // No usar sesiones, solo JWT
    }),

    // Configuración mejorada de JWT
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const jwtSecret = configService.get<string>('JWT_SECRET');
        const jwtExpiresIn = configService.get<string>('JWT_EXPIRES_IN');

        if (jwtSecret === undefined || jwtSecret === null || jwtSecret === '') {
          throw new Error('JWT_SECRET no está configurado en las variables de entorno');
        }

        return {
          secret: jwtSecret,
          signOptions: {
            expiresIn: jwtExpiresIn ?? '15m',
            algorithm: 'HS256',
            issuer: 'ENA-API',
            audience: 'ENA-Client',
          },
          verifyOptions: {
            algorithms: ['HS256'],
            issuer: 'ENA-API',
            audience: 'ENA-Client',
          },
        };
      },
    }),
  ],
  exports: [
    TypeOrmModule,
    JwtStrategy,
    PassportModule,
    JwtModule,
    AuthService, // Exportar AuthService para uso en otros módulos
    UsuarioService, // Exportar UsuarioService para uso en otros módulos
  ],
})
export class AuthModule {}
