import { Body, Controller, Get, Post } from '@nestjs/common'
import { CreateCitaDto } from './dto/create-cita.dto.js'
import { CitasService } from './citas.service.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('citas')
@Controller('citas')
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
