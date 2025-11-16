import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  namespace: 'events',
})
export class EventsGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(EventsGateway.name);
  handleConnection(client: any, ...args: any[]): any {
    this.logger.log(`Client ${client.id} join the conversation`);
    client.join('conv');
  }

  handleDisconnect(client: any): any {
    this.logger.log(`Client ${client.id} disconnect from the conversation`);
  }

  @WebSocketServer()
  server: Server;

  @SubscribeMessage('message-send')
  handleMessage(
    @MessageBody() data: { id: string; content: string },
    @ConnectedSocket() client: Socket,
  ): string {
    client.to('conv').emit('message-receive', { ...data, from: client.id }); // send to all user in this conversation
    this.server.to('conv').emit('message-receive', {
      ...data,
      content: `response: ${data.content}`,
      from: 'AI',
    }); // response answer from ai
    return 'Hello world!';
  }
}
