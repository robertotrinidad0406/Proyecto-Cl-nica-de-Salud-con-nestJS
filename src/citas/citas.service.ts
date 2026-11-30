import { Injectable, NotFoundException } from '@nestjs/common'
import { PacientesService } from '../pacientes/pacientes.service.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateCitaDto } from './dto/create-cita.dto.js'

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacientesService: PacientesService,
  ) {}

  async create(data: CreateCitaDto) {
    const paciente = await this.pacientesService.findOne(data.PacientesId)
    if (!paciente) {
      throw new NotFoundException('El paciente no existe')
    }

    return this.prisma.cita.create({
      data: {
        Motivo: data.Motivo,
        PacientesId: data.PacientesId,
        fechaHora: new Date(data.fechaHora),
        medicoId: data.medicoId,
      },
    })
  }

  findAll() {
    return this.prisma.cita.findMany()
  }
}