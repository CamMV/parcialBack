/* eslint-disable prettier/prettier*/

import { EventoEntity } from 'src/evento/evento.entity/evento.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class AuditorioEntity {
    @PrimaryGeneratedColumn({type: 'bigint'})
    id: number;

    @Column()
    nombre: string;

    @Column()
    capacidad: number;

    @Column()
    ubicacion: string;

    //Relaciones
    @OneToMany(() => EventoEntity, evento => evento.auditorio)
    eventos: EventoEntity[];
}
