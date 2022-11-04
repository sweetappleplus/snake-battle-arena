import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as _ from 'lodash';
import fs from 'fs';
import path from 'path';
import helmet from 'helmet';
import { SwaggerDocumentOptions } from '@nestjs/swagger/dist/interfaces';
import { ConfigService } from '@nestjs/config';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';

interface BootstrapParams {
  AppModule: any;
  serviceName: string;
  additionalSwaggerOptions?: SwaggerDocumentOptions;
  addMiddlewares?: (app: INestApplication, configService: ConfigService) => void;
}

export async function bootstrap(params: BootstrapParams) {
  const app = await NestFactory.create(params.AppModule);

  const configService: ConfigService = app.get(ConfigService);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.use(
    helmet({
      contentSecurityPolicy: true,
      crossOriginEmbedderPolicy: true,
      crossOriginOpenerPolicy: true,
      crossOriginResourcePolicy: {
        policy: 'cross-origin',
      },
      dnsPrefetchControl: true,
      expectCt: true,
      frameguard: true,
      hidePoweredBy: true,
      hsts: true,
      ieNoOpen: true,
      noSniff: true,
      originAgentCluster: true,
      permittedCrossDomainPolicies: true,
      referrerPolicy: true,
      xssFilter: true,
    }),
  );

  if (params.addMiddlewares) {
    params.addMiddlewares(app, configService);
  }

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: configService.get('rmq'),
  });

  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.setGlobalPrefix('api/1.0');

  if (configService.get<boolean>('onBootstrapSwagger')) {
    const swaggerOptions = new DocumentBuilder()
      .setTitle(_.startCase(params.serviceName))
      .setDescription('The online checkout API description')
      .addBearerAuth()
      .setVersion('2.0')
      .build();

    const swaggerDocument = SwaggerModule.createDocument(app, swaggerOptions, params.additionalSwaggerOptions);

    if (swaggerDocument) {
      // console.log(`http://localhost:${configService.get('port')}/api/1.0/${params.serviceName}/swagger`);
      SwaggerModule.setup(`api/1.0/${params.serviceName}/swagger`, app, swaggerDocument, {
        swaggerOptions: { withCredentials: true },
      });
    }

    fs.writeFileSync(path.join(__dirname, '../../openapi.json'), JSON.stringify(swaggerDocument));
  }

  await app.startAllMicroservices();
  await app.listen(configService.get('port'), configService.get('host'));

  return app;
}
