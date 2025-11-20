export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface CsvRow {
  id: string;
  category: string;
  problem: string;
  solution: string;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  isRecording: boolean;
  knowledgeBase: string; // Raw CSV content loaded into memory
}