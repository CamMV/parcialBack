/* eslint-disable prettier/prettier*/

import { AsistenteEntity } from 'src/asistente/asistente.entity/asistente.entity';
import { AuditorioEntity } from 'src/auditorio/auditorio.entity/auditorio.entity';
import { PonenteEntity } from 'src/ponente/ponente.entity/ponente.entity';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class EventoEntity {
    @PrimaryGeneratedColumn({type: 'bigint'})
    id: number;

    @Column()
    titulo: string;

    @Column()
    descripcion: string;

    @Column()
    fecha: Date;

    @Column()
    duracionHoras: number;

    @Column()
    estado: estadoEvento;


    //Relaciones
    @OneToMany(() => PonenteEntity, ponente => ponente.evento)
    ponentes: PonenteEntity[];

    @OneToMany(() => AsistenteEntity, asistente => asistente.evento)
    asistentes: AsistenteEntity[];

    @ManyToOne(() => AuditorioEntity, auditorio => auditorio.eventos)
    auditorio: AuditorioEntity;
}

export enum estadoEvento {
    PROPUESTO = 'PROPUESTO',
    APROBADO = 'APROBADO',
    RECHAZADO = 'RECHAZADO',
}
