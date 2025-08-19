export type Mood = 'happy' | 'sad' | 'angry';

export type Step = 
  | 'home' 
  | 'story' 
  | 'guess-mood' 
  | 'try-sentiment' 
  | 'behind-scenes' 
  | 'game-mode' 
  | 'advanced-game'
  | 'final';

export interface SentenceExample {
  text: string;
  mood: Mood;
}

export interface GameResult {
  sentence: string;
  userGuess: Mood;
  botGuess: Mood;
  correct: boolean;
}

export interface GameStats {
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  difficulty: string;
  streakRecord: number;
}