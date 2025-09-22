import { io, Socket } from 'socket.io-client';
import type { Message } from '../types';

class SocketService {
  private socket: Socket | null = null;

  connect(token: string): Promise<void> {
    this.socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket', 'polling'],
    });

    return new Promise<void>((resolve, reject) => {
      this.socket?.on('connect', () => {
        resolve(); // 无参数调用 resolve
      });
      
      this.socket?.on('connect_error', (error) => {
        reject(error); // 传递错误对象给 reject
      });

      // 可选：添加超时处理
      setTimeout(() => {
        reject(new Error('Connection timeout'));
      }, 10000);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinCharacter(characterId: number) {
    this.socket?.emit('join-character', characterId);
  }

  sendMessage(message: string, characterId: number) {
    this.socket?.emit('send-message', { message, characterId });
  }

  onMessage(callback: (message: Message) => void) {
    this.socket?.on('receive-message', callback);
  }

  onConversationHistory(callback: (messages: Message[]) => void) {
    this.socket?.on('conversation-history', callback);
  }

  onError(callback: (error: { message: string }) => void) {
    this.socket?.on('error', callback);
  }

  isConnected() {
    return this.socket?.connected || false;
  }

  // 可选：添加移除监听器的方法
  offMessage(callback: (message: Message) => void) {
    this.socket?.off('receive-message', callback);
  }

  offConversationHistory(callback: (messages: Message[]) => void) {
    this.socket?.off('conversation-history', callback);
  }

  offError(callback: (error: { message: string }) => void) {
    this.socket?.off('error', callback);
  }
}

export const socketService = new SocketService();