import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// エントリーポイント。サーバを立ち上げる処理が書かれている
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://localhost:5173", // フロントエンドのURLを記載する
    methods: ["GET"], // GETメソッドならOKだよと記載する
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
