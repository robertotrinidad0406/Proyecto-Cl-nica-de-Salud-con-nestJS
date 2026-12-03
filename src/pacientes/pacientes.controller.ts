import { Controller, Get, Param, Body, Post, Put, Delete, NotFoundException, UseGuards } from '@nestjs/common'
import { PacientesService } from './pacientes.service.js'
import { CreatePacienteDto } from './dto/create-pacientes.ts.js'
import { UpdatePacienteDto } from './dto/update-paciente.dto.js'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js'
import { RolesGuard } from '../auth/guards/roles.guard.js'
import { Roles } from '../auth/decorators/roles.decorator.js'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBearerAuth } from '@nestjs/swagger'

@ApiTags('pacientes')
@Controller('pacientes')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('recepcionista')
@ApiBearerAuth()
export class PacientesController {
    constructor(private readonly pacientesService: PacientesService) { }

    @ApiOperation({ summary: 'Obtener todos los pacientes' })
    @Get()
    findAll() {
        return this.pacientesService.findAll()
    }

    @ApiOperation({ summary: 'Obtener un paciente por su ID' })
    @Get(`:id`)
    async findOne(@Param(`id`) id: string) {
        const paciente = await this.pacientesService.findOne(Number(id))
        if (!paciente) {
            throw new NotFoundException(`paciente no encontrado`)
        }
        return paciente
    }

    @ApiOperation({ summary: 'Crear un nuevo paciente' })
    @Post()
    create(@Body() dto: CreatePacienteDto) {
        return this.pacientesService.create(dto)
    }

    @ApiOperation({ summary: 'Actualizar un paciente existente' })
    @Put(`:id`)
    async update(@Param(`id`) id: string, @Body() dto: UpdatePacienteDto) {
        return this.pacientesService.update(Number(id), dto)
    }

    @ApiOperation({ summary: 'Eliminar un paciente existente' })
    @Delete(`:id`)
    async remove(@Param(`id`) id: string) {
        const paciente = await this.pacientesService.findOne(Number(id))
        if (!paciente) {
            throw new NotFoundException(`Paciente removido correctamente`)
        }
        return this.pacientesService.remove(Number(id))
    }
}