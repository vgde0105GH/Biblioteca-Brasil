import { BibliotecasModule } from "./bibliotecas/bibliotecas.module";
import { AdministracaoModule } from "./administracao/administracao.module";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerModule, ThrottlerGuard } from "@nestjs/throttler";
import { AcervoModule } from "./acervo/acervo.module";
import { LeiturasModule } from "./leituras/leituras.module";
import { EmprestimosModule } from "./emprestimos/emprestimos.module";
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { SituacaoController } from "./situacao.controller";
import { UsuariosModule } from "./usuarios/usuarios.module";

// Dados do banco: vêm do arquivo .env, entregue pelo Docker
function lerVariavel(nome: string): string {
  const valor = process.env[nome];
  if (!valor) {
    throw new Error(`Variável ${nome} não encontrada. Confira o arquivo .env`);
  }
  return valor;
}

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: "mysql",
        host: lerVariavel("DB_HOST"),
        port: Number(process.env.DB_PORT ?? 3306),
        username: lerVariavel("DB_USER"),
        password: lerVariavel("DB_PASSWORD"),
        database: lerVariavel("DB_NAME"),
        // registra sozinho as entidades usadas nos módulos (forFeature)
        autoLoadEntities: true,
        // NUNCA alterar as tabelas do alwaysdata automaticamente
        synchronize: false,
      }),
    }),
    UsuariosModule,
    BibliotecasModule,
    AdministracaoModule,
    AcervoModule,
    LeiturasModule,
    EmprestimosModule,
    // Limite de 120 requisições por minuto para cada IP.
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 120 }]),
  ],
  controllers: [SituacaoController],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
