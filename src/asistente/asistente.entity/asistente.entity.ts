/* eslint-disable prettier/prettier*/

import { EventoEntity } from 'src/evento/evento.entity/evento.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class AsistenteEntity {
    @PrimaryGeneratedColumn({type: 'bigint'})
    id: number;

    @Column()
    nombre: string;

    @Column()
    codEstudiante: string;

    @Column()
    email: string;

    //Relaciones
    @ManyToOne(() => EventoEntity, (evento) => evento.asistentes)
    evento: EventoEntity;
}
