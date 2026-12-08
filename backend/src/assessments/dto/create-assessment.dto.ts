import { IsEnum, IsString } from 'class-validator';
// import { AssessmentType } from '@prisma/client';
import { AssessmentType } from '@prisma/client'

export class CreateAssessmentDto {
    @IsString()
    title: string

    @IsEnum(AssessmentType)
    type: AssessmentType
}