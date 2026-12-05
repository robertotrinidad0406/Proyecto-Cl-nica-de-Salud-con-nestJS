import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { CreateCitaDto } from './dto/create-cita.dto.js'
import { CitasService } from './citas.service.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/decorators/roles.decorator.js'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('citas')
@Controller('citas')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('recepcionista')
@ApiBearerAuth()
export class CitasController {
  constructor(private readonly citasService: CitasService) { }

  @ApiOperation({ summary: 'Crear una nueva cita' })
  @Post()
  create(@Body() body: CreateCitaDto) {
    return this.citasService.create(body)
  }

  @ApiOperation({ summary: 'Obtener todas las citas' })
  @Get()
  findAll() {
    return this.citasService.findAll()
  }
}
