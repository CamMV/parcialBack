/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {  EventoEntity } from './evento.entity/evento.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EventoService {
    constructor(
        @InjectRepository(EventoEntity)
        readonly eventoRepository: Repository<EventoEntity>,
    ) {}

    // create
    async create(evento: EventoEntity): Promise<EventoEntity>{
        // asumimos mayor a 0 como positivo
        if (evento.duracionHoras > 0 ){
            return await this.eventoRepository.save(evento)
        }
        else {
            throw new Error(' Evento con una duración no positiva')
        }
    }

    // aprobar evento
    async aprove( id: number){
        const evento: EventoEntity | null = await this.eventoRepository.findOne({where: {id}});
        if (!evento){
            throw new Error('evento no encontrado');
        }
        if (evento.auditorio){
            return true
        }
        else {
            return false
        }
    }

    // find by id
        async findById(id: number): Promise<EventoEntity> {
            const evento = await this.eventoRepository.findOne({where: {id}});
            if (!evento) {
                throw new Error('evento no encontrado');
            }
            return evento;
        }

    //delete evento
    async deleteById(id:number){
        const evento = await this.findById(id)
        const aprobado = await this.aprove(id);

        if (aprobado){
            throw new Error('evento aprobado no s epuede eliminar');
        }else{
            await this.eventoRepository.remove(evento);
        }

    }
}
