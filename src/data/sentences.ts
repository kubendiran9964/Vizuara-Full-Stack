import { Mood } from '../types';

export interface SentenceData {
  text: string;
  mood: Mood;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'school' | 'family' | 'friends' | 'activities' | 'general';
}

export const allSentences: SentenceData[] = [
  // Easy Happy Sentences
  { text: "I love ice cream!", mood: 'happy', difficulty: 'easy', category: 'general' },
  { text: "This is the best day ever!", mood: 'happy', difficulty: 'easy', category: 'general' },
  { text: "I'm so excited for my birthday!", mood: 'happy', difficulty: 'easy', category: 'general' },
  { text: "Playing with my friends is awesome!", mood: 'happy', difficulty: 'easy', category: 'friends' },
  { text: "I love spending time with my family.", mood: 'happy', difficulty: 'easy', category: 'family' },
  { text: "This pizza is absolutely delicious!", mood: 'happy', difficulty: 'easy', category: 'general' },
  { text: "I got an A on my test!", mood: 'happy', difficulty: 'easy', category: 'school' },
  { text: "Summer vacation is going to be amazing!", mood: 'happy', difficulty: 'easy', category: 'activities' },
  { text: "I love reading adventure books!", mood: 'happy', difficulty: 'easy', category: 'activities' },
  { text: "My new bike is super cool!", mood: 'happy', difficulty: 'easy', category: 'general' },

  // Easy Sad Sentences
  { text: "I lost my toy.", mood: 'sad', difficulty: 'easy', category: 'general' },
  { text: "I miss my grandma.", mood: 'sad', difficulty: 'easy', category: 'family' },
  { text: "My pet hamster died yesterday.", mood: 'sad', difficulty: 'easy', category: 'general' },
  { text: "I feel lonely at recess.", mood: 'sad', difficulty: 'easy', category: 'school' },
  { text: "I can't find my homework anywhere.", mood: 'sad', difficulty: 'easy', category: 'school' },
  { text: "It's raining and I can't go outside.", mood: 'sad', difficulty: 'easy', category: 'activities' },
  { text: "My best friend moved away.", mood: 'sad', difficulty: 'easy', category: 'friends' },
  { text: "I broke my favorite mug.", mood: 'sad', difficulty: 'easy', category: 'general' },
  { text: "I didn't get invited to the party.", mood: 'sad', difficulty: 'easy', category: 'friends' },
  { text: "I'm worried about the big test tomorrow.", mood: 'sad', difficulty: 'easy', category: 'school' },

  // Easy Angry Sentences
  { text: "I don't like homework.", mood: 'angry', difficulty: 'easy', category: 'school' },
  { text: "Stop making that annoying noise!", mood: 'angry', difficulty: 'easy', category: 'general' },
  { text: "This game is really frustrating me!", mood: 'angry', difficulty: 'easy', category: 'activities' },
  { text: "I hate when people are mean to me.", mood: 'angry', difficulty: 'easy', category: 'friends' },
  { text: "This homework is way too hard!", mood: 'angry', difficulty: 'easy', category: 'school' },
  { text: "I'm mad that I have to clean my room.", mood: 'angry', difficulty: 'easy', category: 'family' },
  { text: "The internet is so slow today!", mood: 'angry', difficulty: 'easy', category: 'general' },
  { text: "I can't believe I lost the game again!", mood: 'angry', difficulty: 'easy', category: 'activities' },
  { text: "My little brother is being so annoying!", mood: 'angry', difficulty: 'easy', category: 'family' },
  { text: "I'm frustrated with this math problem.", mood: 'angry', difficulty: 'easy', category: 'school' },

  // Medium Difficulty Sentences
  { text: "Even though it's raining, I'm having a wonderful time indoors.", mood: 'happy', difficulty: 'medium', category: 'general' },
  { text: "I feel disappointed that the field trip was cancelled.", mood: 'sad', difficulty: 'medium', category: 'school' },
  { text: "It's irritating when people don't listen to me.", mood: 'angry', difficulty: 'medium', category: 'general' },
  { text: "I'm thrilled about learning to play the guitar!", mood: 'happy', difficulty: 'medium', category: 'activities' },
  { text: "I feel overwhelmed by all this schoolwork.", mood: 'sad', difficulty: 'medium', category: 'school' },
  { text: "I'm getting impatient waiting for my turn.", mood: 'angry', difficulty: 'medium', category: 'general' },
  { text: "I'm grateful for all the help my teacher gives me.", mood: 'happy', difficulty: 'medium', category: 'school' },
  { text: "I feel left out when my friends play without me.", mood: 'sad', difficulty: 'medium', category: 'friends' },
  { text: "I'm annoyed that my phone battery died.", mood: 'angry', difficulty: 'medium', category: 'general' },
  { text: "I'm proud of myself for finishing this difficult project.", mood: 'happy', difficulty: 'medium', category: 'school' },

  // Hard Difficulty Sentences (Mixed emotions or subtle)
  { text: "I'm nervous but excited about the school play.", mood: 'happy', difficulty: 'hard', category: 'school' },
  { text: "I feel bittersweet about graduating from elementary school.", mood: 'sad', difficulty: 'hard', category: 'school' },
  { text: "I'm conflicted about whether to tell my friend the truth.", mood: 'sad', difficulty: 'hard', category: 'friends' },
  { text: "I suppose this movie is okay, but I've seen better.", mood: 'sad', difficulty: 'hard', category: 'activities' },
  { text: "I'm not particularly thrilled about doing chores today.", mood: 'angry', difficulty: 'hard', category: 'family' },
  { text: "I guess I'm satisfied with my performance, though I could do better.", mood: 'happy', difficulty: 'hard', category: 'general' },
  { text: "I'm somewhat disappointed in how things turned out.", mood: 'sad', difficulty: 'hard', category: 'general' },
  { text: "I find it mildly irritating when people interrupt me.", mood: 'angry', difficulty: 'hard', category: 'general' },
  { text: "I'm cautiously optimistic about tomorrow's weather.", mood: 'happy', difficulty: 'hard', category: 'general' },
  { text: "I have mixed feelings about moving to a new school.", mood: 'sad', difficulty: 'hard', category: 'school' },
];

export const getRandomSentences = (count: number, difficulty?: 'easy' | 'medium' | 'hard'): SentenceData[] => {
  let filteredSentences = allSentences;
  
  if (difficulty) {
    filteredSentences = allSentences.filter(s => s.difficulty === difficulty);
  }
  
  const shuffled = [...filteredSentences].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getSentencesByCategory = (category: string, count: number): SentenceData[] => {
  const filtered = allSentences.filter(s => s.category === category);
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const getBalancedSentences = (count: number): SentenceData[] => {
  const perMood = Math.ceil(count / 3);
  const happy = allSentences.filter(s => s.mood === 'happy').sort(() => Math.random() - 0.5).slice(0, perMood);
  const sad = allSentences.filter(s => s.mood === 'sad').sort(() => Math.random() - 0.5).slice(0, perMood);
  const angry = allSentences.filter(s => s.mood === 'angry').sort(() => Math.random() - 0.5).slice(0, perMood);
  
  return [...happy, ...sad, ...angry].sort(() => Math.random() - 0.5).slice(0, count);
};