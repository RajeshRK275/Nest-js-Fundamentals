import { IsArray, IsDateString, IsMilitaryTime, IsNotEmpty, IsString } from "class-validator";

export class CreateSongDto {
    @IsNotEmpty()
    @IsString()
    readonly title: string;

    @IsNotEmpty()
    @IsArray()
    readonly artist: string[];

    @IsNotEmpty()
    @IsDateString()
    readonly releasedDate : Date;

    @IsNotEmpty()
    @IsMilitaryTime()
    readonly duration: Date;
}