import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PonenteModule } from './ponente/ponente.module';
import { EventoModule } from './evento/evento.module';
import { AsistenteModule } from './asistente/asistente.module';
import { AuditorioModule } from './auditorio/auditorio.module';
import { PonenteServiceService } from './ponente.service/ponente.service.service';

@Module({
  imports: [PonenteModule, EventoModule, AsistenteModule, AuditorioModule],
  controllers: [AppController],
  providers: [AppService, PonenteServiceService],
})
export class AppModule {}
