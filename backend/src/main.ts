import type { Request, Response, NextFunction } from "express";
import { ErroBancoFilter } from "./comum/erro-banco.filter";
import "reflect-metadata";
import { NestFactory } from "@nestjs/core";

import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";
import { ORIGEM_SITE, origemBloqueada } from "./comum/origem-site";

async function iniciar() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new ErroBancoFilter());
  // Só confio no proxy se eu ligar isso no .env.
  if (process.env.CONFIAR_PROXY === "true")
    app.getHttpAdapter().getInstance().set("trust proxy", 1);
  // Bloqueio alterações vindas de outros sites.
  app.use((requisicao: Request, resposta: Response, proximo: NextFunction) => {
    if (origemBloqueada(requisicao)) {
      resposta.status(403).json({ message: "Origem não autorizada." });
      return;
    }
    proximo();
  });

  // CORS: autoriza o site Vue (localhost:3000) a chamar esta API
  app.enableCors({ origin: ORIGEM_SITE, credentials: true });

  // Swagger: documentação e testes da API em http://localhost:8080/api/docs
  const configuracao = new DocumentBuilder()
    .setTitle("API do Projeto Final")
    .setDescription("Rotas da API do projeto final do Senac")
    .setVersion("1.0")

    .build();
  const documento = SwaggerModule.createDocument(app, configuracao);
  SwaggerModule.setup("api/docs", app, documento);

  await app.listen(8080);
}

iniciar();
