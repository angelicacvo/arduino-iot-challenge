import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArduinoModule } from './arduino/arduino.module';
import { AuthModule } from './auth/auth.module';
import { MetricsModule } from './metrics/metrics.module';

@Module({
  imports: [ArduinoModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
