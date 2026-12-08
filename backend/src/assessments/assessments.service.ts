import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';

@Injectable()
export class AssessmentsService {

    constructor(private prisma: PrismaService) { }

    getAll() {
        return this.prisma.assessment.findMany()
    }

    async getById(id: number) {
        const assessment = await this.prisma.assessment.findUnique({ where: { id } })
        if (!assessment) {
            throw new NotFoundException("Not found")
        }
        return assessment
    }

    createAssessment(dto: CreateAssessmentDto) {
        return this.prisma.assessment.create({
            data: {
                title: dto.title,
                type: dto.type,
            },
        });
    }

    async updateAssessment(id: number, dto: UpdateAssessmentDto) {
        await this.getById(id)
        return await this.prisma.assessment.update({
            where: { id },
            data: dto
        })
    }

    async deleteAssessment(id: number) {
        await this.getById(id)
        const assessment = await this.prisma.assessment.delete({
            where: { id }
        })

        return {
            message: `id: ${id} öçirildi`
        }
    }
}
