import type { ExecutionContext } from '@nestjs/common';
import { createParamDecorator, InternalServerErrorException } from '@nestjs/common';
import type { IJwtPayload } from '../interfaces';

interface IRequestWithUser {
  user?: IJwtPayload & { isActive: boolean };
}

// Interface para el usuario devuelto por el decorador (solo propiedades válidas)
export interface IGetUserResult {
  id: number;
  usuario?: string | undefined;
  roles?: string[] | undefined;
  isActive: boolean;
}

export const GetUser = createParamDecorator(
  (data: keyof IGetUserResult, ctx: ExecutionContext): IGetUserResult | unknown => {
    const req = ctx.switchToHttp().getRequest<IRequestWithUser>();
    const user = req.user;

    if (!user) throw new InternalServerErrorException('User not found (request)');

    // Crear objeto con solo las propiedades válidas del payload JWT
    const userResult: IGetUserResult = {
      id: user.id,
      usuario: user.usuario ?? undefined,
      roles: user.roles ?? undefined,
      isActive: user.isActive ?? true,
    };

    // Si se solicita una propiedad específica
    if (data) {
      if (data in userResult) {
        return userResult[data];
      }
      throw new InternalServerErrorException(`Property '${data}' not found in user`);
    }

    // Devolver el objeto completo sin propiedades undefined
    return userResult;
  },
);
