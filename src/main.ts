import { AppModule } from './app.module';
import { IoAdapter } from '@nestjs/platform-socket.io';
import { bootstrap } from './lib';

bootstrap({
  AppModule,
  serviceName: 'battleArena',
  addMiddlewares: (app) => {
    app.useWebSocketAdapter(new IoAdapter(app));
    app.get('IShutdownService').subscribeToShutdown(async () => {
      await app.close();
    });
  },
});
