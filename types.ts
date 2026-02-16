
export interface Task {
  id: string;
  title: string;
  text: string;
  keywords: string[];
}

export interface SimOption {
  text: string;
  kingly: boolean;
  feedback: string;
}

export interface SimStep {
  question: string;
  options: SimOption[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type ActiveTab = 'board' | 'sim' | 'lab' | 'ai';
