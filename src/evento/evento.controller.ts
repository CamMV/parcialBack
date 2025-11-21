/* eslint-disable @typescript-eslint/no-unsafe-call */
/*eslint-disable prettier/prettier*/

import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { EventoService } from './evento.service';
import { EventoEntity } from './evento.entity/evento.entity';

@Controller('evento')
export class EventoController {
    constructor ( private readonly eventoService: EventoService) {}

    @Post()
    async create(@Body() eventoEntity: EventoEntity){
        const evento = await this.eventoService.create(eventoEntity)
        return HttpCode(501)
    }

    @Get()
    async findById(@Param id: number){
        const evento = await this.eventoService.findById(id)
        if (!evento){
            return HttpCode(404)
        }else{
            //correcto xd
            return HttpCode(404)
        }
    }

    
}
