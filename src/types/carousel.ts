
// Nominal types para type safety
declare const __brand: unique symbol;
type Brand<T, TBrand> = T & { [__brand]: TBrand };

// Interfaces para tipagem
export interface MessageCallback {
  (payload: unknown, ack: () => void, nack: () => void): void;
}

// Tipos nominais específicos
export type PhoneNumber = Brand<string, 'PhoneNumber'>; // Formato: "5515991957645"
export type Timestamp = Brand<number, 'Timestamp'>; // Unix timestamp em milliseconds

export interface Item {
  id: number;
  title: string;
  content: string;
  bgColor: string;
  imageUrl: string;
}