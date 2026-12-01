import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, IsEmail, IsInt } from "class-validator";

export class CreateMedicosDto {
    @ApiProperty({ example: "LIC-12345" })
    @IsString()
    @IsNotEmpty() NumeroLicencia: string;

    @ApiProperty({ example: 1 })
    @IsInt()
    @IsNotEmpty() userId: number;

    @ApiProperty({ example: 1 })
    @IsInt()
    @IsNotEmpty()
    EspecialidadId: number;

    @ApiProperty({ example: "Pérez" })
    @IsString()
    @IsNotEmpty() apellido: string;

    @ApiProperty({ example: "dr.juan.perez@example.com" })
    @IsEmail()
    @IsNotEmpty() correo: string;

    @ApiProperty({ example: "1234567890" })
    @IsString()
    @IsNotEmpty() telefono: string;
}