/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PonenteEntity, RolPonente } from './ponente.entity/ponente.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PonenteService {
    constructor(
        @InjectRepository(PonenteEntity)
        readonly ponenteRepository: Repository<PonenteEntity>,
    ) {}

    //crear ponente
    async create (ponente: PonenteEntity): Promise<PonenteEntity> {
        if (ponente.tipoPonente === RolPonente.INTERNO && ponente.email.endsWith('.edu')){
            return await this.ponenteRepository.save(ponente);
        }
        else if (ponente.tipoPonente === RolPonente.INVITADO && ponente.email.includes('@')){
            return await this.ponenteRepository.save(ponente);
        }
        else {
            throw new Error('El email no es válido para el tipo de ponente especificado.');
        }
    }

    // find by id
    async findById(id: number): Promise<PonenteEntity> {
        const ponente = await this.ponenteRepository.findOne({where: {id}});
        if (!ponente) {
            throw new Error('Ponente no encontrado jaja');
        }
        return ponente;
    }



    // delete by id
    async deleteById(id:number){
        const ponente = await this.findById(id);
        if (ponente.evento) {
            throw new Error('No se puede eliminar el ponente porque está asociado a un evento.');
        }
        else {
            await this.ponenteRepository.remove(ponente)
        }
    }
}
