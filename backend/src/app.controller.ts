import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // GETメソッドで呼ばれたリクエストはここに来る
    // app.service.tsのgetHello()メソッドを呼ぶ
    return this.appService.getHello();
  }
}
