// socketApi.ts
import { io, Socket } from "socket.io-client";
import { API } from "./serverApi";

type ServerToClientEvents = {
  stock_price_update: (response: StockData) => void;
  error: (error: Error) => void;
};

type ClientToServerEvents = {
  subscribe_stocks: (message: number[], ack: (response: any) => void) => void;
  unsubscribe_stocks: (message: number[], ack: (response: any) => void) => void;
};

interface DepthItem {
  quantity: number;
  price: number;
  orders: number;
}

interface OHLC {
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface StockData {
  tradable: boolean;
  mode: string;
  instrument_token: number;
  last_price: number;
  last_traded_quantity: number;
  average_traded_price: number;
  volume_traded: number;
  total_buy_quantity: number;
  total_sell_quantity: number;
  ohlc: OHLC;
  change: number;
  last_trade_time: string;
  exchange_timestamp: string;
  oi: number;
  oi_day_high: number;
  oi_day_low: number;
  depth: {
    buy: DepthItem[];
    sell: DepthItem[];
  };
}

class SocketService {
  private socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;
  private readonly SOCKET_URL = API.SocketUrl;
  private subscribedInstruments: number[] = [];

  connect(): void {
    if (!this.socket) {
      this.socket = io(this.SOCKET_URL, {
        transports: ["websocket"],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });

      // Handle automatic resubscription on reconnect
      this.socket.on('connect', () => {
        if (this.subscribedInstruments.length > 0) {
          this.subscribeStocks(this.subscribedInstruments, () => {
            console.log('Resubscribed to instruments after reconnect');
          });
        }
      });
    }
  }

  disconnect(): void {
    if (this.socket) {
      // Unsubscribe from all instruments before disconnecting
      if (this.subscribedInstruments.length > 0) {
        this.unsubscribeStocks(this.subscribedInstruments, () => {
          this.socket?.disconnect();
          this.socket = null;
          this.subscribedInstruments = [];
        });
      } else {
        this.socket.disconnect();
        this.socket = null;
      }
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  subscribeStocks(
    instruments: number[],
    callback: (response: any) => void
  ): void {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    // Filter out already subscribed instruments
    const newInstruments = instruments.filter(
      inst => !this.subscribedInstruments.includes(inst)
    );

    if (newInstruments.length === 0) {
      callback({ status: 'success', message: 'Already subscribed to all instruments' });
      return;
    }

    this.socket.emit("subscribe_stocks", newInstruments, (response) => {
      if (response.status === 'success') {
        this.subscribedInstruments = [...this.subscribedInstruments, ...newInstruments];
      }
      callback(response);
    });
  }

  unsubscribeStocks(
    instruments: number[],
    callback: (response: any) => void
  ): void {
    if (!this.socket) {
      console.error('Socket not connected');
      return;
    }

    // Filter only instruments that are actually subscribed
    const instrumentsToUnsubscribe = instruments.filter(inst => 
      this.subscribedInstruments.includes(inst)
    );

    if (instrumentsToUnsubscribe.length === 0) {
      callback({ status: 'success', message: 'No matching subscriptions found' });
      return;
    }

    this.socket.emit("unsubscribe_stocks", instrumentsToUnsubscribe, (response) => {
      if (response.status === 'success') {
        this.subscribedInstruments = this.subscribedInstruments.filter(
          inst => !instrumentsToUnsubscribe.includes(inst)
        );
      }
      callback(response);
    });
  }

  unsubscribeAllStocks(callback: (response: any) => void): void {
    if (!this.socket || this.subscribedInstruments.length === 0) {
      callback({ status: 'success', message: 'No active subscriptions' });
      return;
    }

    this.unsubscribeStocks([...this.subscribedInstruments], callback);
  }

  onStockPriceUpdate(callback: (data: StockData) => void): void {
    this.socket?.on("stock_price_update", callback);
  }

  removeStockPriceUpdateListener(callback?: (data: StockData) => void): void {
    this.socket?.off("stock_price_update", callback);
  }

  onError(callback: (err: Error) => void): void {
    this.socket?.on("error", callback);
  }

  removeErrorListener(callback?: (err: Error) => void): void {
    this.socket?.off("error", callback);
  }

  onConnect(callback: () => void): void {
    this.socket?.on("connect", callback);
  }

  removeConnectListener(callback: () => void): void {
    this.socket?.off("connect", callback);
  }

  onDisconnect(callback: () => void): void {
    this.socket?.on("disconnect", callback);
  }

  removeDisconnectListener(callback: () => void): void {
    this.socket?.off("disconnect", callback);
  }

  getSubscribedInstruments(): number[] {
    return [...this.subscribedInstruments];
  }

  getSocket() {
    return this.socket;
  }
}

export const socketService = new SocketService();