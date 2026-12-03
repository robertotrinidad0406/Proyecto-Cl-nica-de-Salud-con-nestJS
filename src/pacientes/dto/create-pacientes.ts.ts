import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsEmail } from "class-validator";

export class CreatePacienteDto {
    @ApiProperty({ example: "Juan" })
    @IsString()
    @IsNotEmpty() nombre: string;

    @ApiProperty({ example: "Pérez" })
    @IsString()
    @IsNotEmpty() apellido: string;

    @ApiProperty({ example: "juan.perez@example.com" })
    @IsEmail()
    @IsNotEmpty() correo: string;

    @ApiProperty({ example: "1234567890" })
    @IsNotEmpty()
    telefono: string;
}