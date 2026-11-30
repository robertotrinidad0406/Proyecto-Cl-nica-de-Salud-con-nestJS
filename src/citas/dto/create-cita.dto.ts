import { IsDateString, IsInt, IsNotEmpty, IsString } from 'class-validator'

export class CreateCitaDto {
  @IsDateString()
  fechaHora: string

  @IsString()
  @IsNotEmpty()
  Motivo: string

  @IsInt()
  PacientesId: number

  @IsInt()
  medicoId: number
}
