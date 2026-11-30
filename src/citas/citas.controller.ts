import { Body, Controller, Get, Post } from '@nestjs/common'
import { CreateCitaDto } from './dto/create-cita.dto.js'
import { CitasService } from './citas.service.js'

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) {}

  @Post()
  create(@Body() body: CreateCitaDto) {
    return this.citasService.create(body)
  }

  @Get()
  findAll() {
    return this.citasService.findAll()
  }
}
