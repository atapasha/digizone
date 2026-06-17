import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import config from 'config';
import { AllExceptionsFilter } from './httpExceptionFilter';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    MongooseModule.forRoot(config.get('mongodbUrl')),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService,{
    provide: 'APP_FILTER',
    useClass: AllExceptionsFilter,
  }],
})
export class AppModule {}
