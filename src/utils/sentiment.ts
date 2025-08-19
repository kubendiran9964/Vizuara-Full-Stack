export interface SentimentResult {
  score: number;
  mood: 'happy' | 'sad' | 'angry';
  confidence: number;
}

const positiveWords = [
  'amazing', 'awesome', 'best', 'beautiful', 'brilliant', 'cool', 'excellent',
  'fantastic', 'fun', 'good', 'great', 'happy', 'incredible', 'joy', 'love',
  'nice', 'perfect', 'pleased', 'super', 'terrific', 'wonderful', 'yes',
  'exciting', 'delicious', 'sunny', 'smile', 'laugh', 'celebrate', 'win'
];

const negativeWords = [
  'angry', 'awful', 'bad', 'boring', 'disappointed', 'disgusting', 'fail',
  'gross', 'hate', 'horrible', 'lost', 'mad', 'mean', 'nasty', 'no',
  'sad', 'scared', 'terrible', 'ugly', 'upset', 'worried', 'wrong',
  'annoying', 'frustrated', 'broken', 'hurt', 'cry', 'sick', 'tired'
];

export function analyzeSentiment(text: string): SentimentResult {
  const words = text.toLowerCase().split(/\s+/);
  let positiveCount = 0;
  let negativeCount = 0;
  
  words.forEach(word => {
    // Remove punctuation
    const cleanWord = word.replace(/[^\w]/g, '');
    if (positiveWords.includes(cleanWord)) {
      positiveCount++;
    } else if (negativeWords.includes(cleanWord)) {
      negativeCount++;
    }
  });
  
  const totalSentimentWords = positiveCount + negativeCount;
  let score = 0;
  let mood: 'happy' | 'sad' | 'angry' = 'happy';
  
  if (totalSentimentWords === 0) {
    // Neutral
    score = 0;
    mood = 'happy'; // Default to happy for neutral
  } else {
    score = (positiveCount - negativeCount) / totalSentimentWords;
    
    if (score > 0.1) {
      mood = 'happy';
    } else if (score < -0.1) {
      // Distinguish between sad and angry based on specific words
      const angryWords = words.some(word => 
        ['angry', 'mad', 'hate', 'annoying', 'frustrated'].includes(word.replace(/[^\w]/g, ''))
      );
      mood = angryWords ? 'angry' : 'sad';
    } else {
      mood = 'happy'; // Slightly positive or neutral
    }
  }
  
  const confidence = Math.min(Math.abs(score) * 100 + 20, 95);
  
  return { score, mood, confidence };
}