import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    // Hello World!という文字列を返す
    return 'こんにちは！';
  }
}
