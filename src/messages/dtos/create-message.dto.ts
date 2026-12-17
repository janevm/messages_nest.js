import {IsString, IsNotEmpty} from 'class-validator';   

//DTO e pipe za validacija na podatokot koj se prakja vo requestot. 

export class CreateMessageDto {
    @IsString()
    @IsNotEmpty()
    content: string;
}