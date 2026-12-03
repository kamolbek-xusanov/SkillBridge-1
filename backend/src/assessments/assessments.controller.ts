import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CreateAssessmentDto } from './dto/create-assessment.dto';
import { AssessmentsService } from './assessments.service';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';


@Controller('assessments')
export class AssessmentsController {

    constructor(private assessmentService: AssessmentsService) { }

    @Get()
    getAll() {
        return this.assessmentService.getAll()
    }


    @Get(':id')
    async getAssessment(@Param('id', ParseIntPipe) id: string) {
        const assessmentId = Number(id)
        const result = await this.assessmentService.getById(assessmentId)

        return result
    }

    @Post()
    postAssessment(@Body() body: CreateAssessmentDto) {
        return this.assessmentService.createAssessment(body)
    }

    @Patch(':id')
    updateAssessment(@Param('id', ParseIntPipe) id : number, @Body() body: UpdateAssessmentDto) {
        return this.assessmentService.updateAssessment(id, body)
    }

    @Delete(':id')
    deleteAssessment(@Param('id', ParseIntPipe) id: number) {
        return this.assessmentService.deleteAssessment(id)
    }
}