import { ArgumentsHost, Catch, ConflictException, ExceptionFilter, HttpException, NotFoundException } from '@nestjs/common'
import { Prisma } from '../../generated/prisma/client.js';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost): void {
    let httpException: HttpException;

    switch (exception.code) {
      case 'P2002':
        httpException = new ConflictException('Ya existe un registro con ese valor único');
        break;
      case 'P2025':
        httpException = new NotFoundException('Registro no encontrado');
        break;
      default:
        throw exception
    }

    const response = host.switchToHttp().getResponse();
    response.status(httpException.getStatus()).json(httpException.getResponse());
  }
}
