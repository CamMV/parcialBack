/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */


import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AuditorioEntity } from './auditorio.entity/auditorio.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuditorioService {
    constructor(
            @InjectRepository(AuditorioEntity)
            readonly auditorioRepository: Repository<AuditorioEntity>,
        ) {}

    // create
    async create(auditorio: AuditorioEntity): Promise<AuditorioEntity>{
        if (auditorio.capacidad > 0){
            return await this.auditorioRepository.save(auditorio)
        }else {
            throw new Error('Auditorio con capacidad menor a 0')
        }
    }
}
