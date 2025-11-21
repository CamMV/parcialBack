/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AsistenteEntity } from './asistente.entity/asistente.entity';
import { Repository } from 'typeorm';
import { EventoEntity } from 'src/evento/evento.entity/evento.entity';

@Injectable()
export class AsistenteService {
    constructor(
            @InjectRepository(AsistenteEntity)
            readonly asistenteRepository: Repository<AsistenteEntity>,
        ) {}

    // find by id
            async findById(id: number): Promise<AsistenteEntity> {
                const asistente = await this.asistenteRepository.findOne({where: {id}});
                if (!asistente) {
                    throw new Error('asistente no encontrado');
                }
                return asistente;
            }

    // registrar asistente
    async register(asistente: AsistenteEntity): Promise<AsistenteEntity>{
        const evento = await this.findById(asistente.id)
        const correo = asistente.email;
        
    }

    // find by evento
            async findByEvento(evento: EventoEntity): Promise<AsistenteEntity> {
                const asistente = await this.asistenteRepository.findOne({where: {evento}});
                if (!asistente) {
                    throw new Error('asistente no encontrado por evento');
                }
                return asistente;
            }
}
