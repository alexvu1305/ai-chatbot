export enum Role {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  id: string;
  role: Role;
  text: string;
  timestamp: Date;
}

export interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  isLoading: boolean;
}

// KB Types
export interface ErrorDefinition {
  code: string | null;
  title: string;
  cause?: string;
  solution: string;
  module: string;
  category?: string;
  service?: string;
  source?: string;
  is_message_only?: boolean;
  description?: string;
}

export interface RefundInfo {
  bank_name: string;
  bank_short?: string;
  refund_template: string; // M1, M2
}

export interface RefundFailedInfo {
  bank_name: string;
  bank_short?: string;
  refund_failed_template: string; // F1, F2
}