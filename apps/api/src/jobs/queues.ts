import { Queue } from 'bullmq';
import { ConfigService } from '@nestjs/config';

export const createQueue = (name: string, config: ConfigService) => {
  return new Queue(name, {
    connection: {
      host: config.get<string>('redis.host'),
      port: config.get<number>('redis.port')
    }
  });
};
