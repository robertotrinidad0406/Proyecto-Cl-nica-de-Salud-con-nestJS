import { ApiProperty } from '@nestjs/swagger'
import { IsDateString, IsInt, IsNotEmpty, IsString } from 'class-validator'

export class CreateCitaDto {
  @ApiProperty({ example: "2023-10-10T10:00:00.000Z" })
  @IsDateString()
  fechaHora: string

  @ApiProperty({ example: "Revisión médica" })
  @IsString()
  @IsNotEmpty()
  Motivo: string

  @ApiProperty({ example: 1 })
  @IsInt()
  PacientesId: number

  @ApiProperty({ example: 1 })
  @IsInt()
  medicoId: number
}
