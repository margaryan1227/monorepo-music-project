import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NatsClientsService {
  constructor(private readonly natsClientsService: NatsClientsService, private readonly configService: ConfigService) {}
}
