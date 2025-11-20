import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArduinoModule } from './arduino/arduino.module';
import { MetricsModule } from './metrics/metrics.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [ArduinoModule, MetricsModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
