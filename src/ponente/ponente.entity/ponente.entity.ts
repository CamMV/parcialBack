/* eslint-disable prettier/prettier*/

import { EventoEntity } from 'src/evento/evento.entity/evento.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class PonenteEntity {
    @PrimaryGeneratedColumn({type: 'bigint'})
    id: number;

    @Column()
    numCedula: number;

    @Column()
    nombre?: string;
    
    @Column()
    email: string;

    @Column()
    tipoPonente: RolPonente;

    @Column()
    especialidad: string;

    // relaciones: un ponente puede tener muchos eventos
    @ManyToOne(() => EventoEntity, (evento) => evento.ponentes)
    evento: EventoEntity;

}


export enum RolPonente {
    INTERNO = 'INTERNO',
    INVITADO = 'INVITADO',
}


