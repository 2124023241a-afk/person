export interface Recommendation {
  title: string;
  type: "book" | "course" | "exercise" | "career";
  description: string;
  link?: string;
  matchDimensions: string[];
  matchCondition: "high" | "low";
}

export const recommendationDB: Recommendation[] = [
  // Big Five - Openness
  { title: "Big Magic: Creative Living Beyond Fear", type: "book", description: "by Elizabeth Gilbert. Inspires creative thinking and embracing curiosity.", matchDimensions: ["openness"], matchCondition: "high" },
  { title: "Creative Confidence", type: "book", description: "by Tom & David Kelley. Unlocking creativity through design thinking principles.", matchDimensions: ["openness"], matchCondition: "high" },
  { title: "The Artist's Way", type: "book", description: "by Julia Cameron. A 12-week course in discovering and recovering your creative self.", matchDimensions: ["openness"], matchCondition: "low" },
  { title: "Daily creative journaling", type: "exercise", description: "Spend 15 minutes each morning writing freely without judgment. Focus on quantity over quality.", matchDimensions: ["openness"], matchCondition: "low" },

  // Big Five - Conscientiousness
  { title: "Atomic Habits", type: "book", description: "by James Clear. Build good habits and break bad ones through tiny changes.", matchDimensions: ["conscientiousness"], matchCondition: "low" },
  { title: "Deep Work", type: "book", description: "by Cal Newport. Rules for focused success in a distracted world.", matchDimensions: ["conscientiousness"], matchCondition: "high" },
  { title: "Getting Things Done", type: "book", description: "by David Allen. The art of stress-free productivity.", matchDimensions: ["conscientiousness"], matchCondition: "low" },
  { title: "Time-blocking practice", type: "exercise", description: "Schedule your day in 30-minute blocks. Review and adjust weekly. Track task completion rate.", matchDimensions: ["conscientiousness"], matchCondition: "low" },

  // Big Five - Extraversion
  { title: "Quiet: The Power of Introverts", type: "book", description: "by Susan Cain. Understanding and leveraging introverted strengths.", matchDimensions: ["extraversion"], matchCondition: "low" },
  { title: "How to Win Friends and Influence People", type: "book", description: "by Dale Carnegie. Timeless principles for building relationships.", matchDimensions: ["extraversion"], matchCondition: "low" },
  { title: "Toastmasters International", type: "course", description: "Practice public speaking and leadership in a supportive environment.", matchDimensions: ["extraversion"], matchCondition: "low" },

  // Big Five - Agreeableness
  { title: "Crucial Conversations", type: "book", description: "by Kerry Patterson. Tools for talking when stakes are high.", matchDimensions: ["agreeableness"], matchCondition: "low" },
  { title: "Nonviolent Communication", type: "book", description: "by Marshall Rosenberg. A language of life for compassionate connection.", matchDimensions: ["agreeableness"], matchCondition: "high" },
  { title: "Boundary-setting practice", type: "exercise", description: "Practice saying 'no' to one low-stakes request per day. Journal about the experience.", matchDimensions: ["agreeableness"], matchCondition: "high" },

  // Big Five - Neuroticism
  { title: "The Happiness Trap", type: "book", description: "by Russ Harris. ACT-based approach to stop struggling and start living.", matchDimensions: ["neuroticism"], matchCondition: "high" },
  { title: "Why Zebras Don't Get Ulcers", type: "book", description: "by Robert Sapolsky. Understanding stress and its management.", matchDimensions: ["neuroticism"], matchCondition: "high" },
  { title: "Headspace App", type: "course", description: "Daily guided meditation practice. Start with 10 minutes/day.", matchDimensions: ["neuroticism"], matchCondition: "high" },
  { title: "Progressive muscle relaxation", type: "exercise", description: "15-minute daily practice. Systematically tense and release muscle groups from toes to head.", matchDimensions: ["neuroticism"], matchCondition: "high" },

  // MI - Linguistic
  { title: "On Writing Well", type: "book", description: "by William Zinsser. Classic guide to writing nonfiction.", matchDimensions: ["linguistic"], matchCondition: "high" },
  { title: "The Elements of Style", type: "book", description: "by Strunk & White. Essential writing reference.", matchDimensions: ["linguistic"], matchCondition: "low" },
  { title: "Daily writing challenge", type: "exercise", description: "Write 500 words every day for 30 days on any topic. Track improvement.", matchDimensions: ["linguistic"], matchCondition: "low" },

  // MI - Logical-Mathematical
  { title: "Thinking, Fast and Slow", type: "book", description: "by Daniel Kahneman. Understanding the two systems that drive thinking.", matchDimensions: ["logicalMathematical"], matchCondition: "high" },
  { title: "A Mind for Numbers", type: "book", description: "by Barbara Oakley. How to excel at math and science.", matchDimensions: ["logicalMathematical"], matchCondition: "low" },
  { title: "Brilliant.org", type: "course", description: "Interactive courses in math, logic, and computer science.", matchDimensions: ["logicalMathematical"], matchCondition: "low" },
  { title: "Sudoku / logic puzzles daily", type: "exercise", description: "Solve 2-3 logic puzzles each day. Gradually increase difficulty.", matchDimensions: ["logicalMathematical"], matchCondition: "low" },

  // MI - Spatial
  { title: "Drawing on the Right Side of the Brain", type: "book", description: "by Betty Edwards. Learn to draw through perceptual skills.", matchDimensions: ["spatial"], matchCondition: "low" },
  { title: "Design as Art", type: "book", description: "by Bruno Munari. Exploring visual thinking and design.", matchDimensions: ["spatial"], matchCondition: "high" },

  // MI - Interpersonal
  { title: "Emotional Intelligence 2.0", type: "book", description: "by Travis Bradberry. Strategies to increase your EQ.", matchDimensions: ["interpersonal"], matchCondition: "low" },
  { title: "The Culture Map", type: "book", description: "by Erin Meyer. Decoding how people think and work across cultures.", matchDimensions: ["interpersonal"], matchCondition: "high" },

  // MI - Intrapersonal
  { title: "Man's Search for Meaning", type: "book", description: "by Viktor Frankl. Finding purpose through suffering.", matchDimensions: ["intrapersonal"], matchCondition: "high" },
  { title: "The Daily Stoic", type: "book", description: "by Ryan Holiday. 366 meditations on wisdom and self-mastery.", matchDimensions: ["intrapersonal"], matchCondition: "low" },
  { title: "Morning pages journaling", type: "exercise", description: "Write 3 pages stream-of-consciousness each morning to develop self-awareness.", matchDimensions: ["intrapersonal"], matchCondition: "low" },

  // Cognitive
  { title: "Brain Training: Dual N-Back", type: "exercise", description: "Practice dual n-back exercises 20 minutes/day. Proven to improve working memory.", matchDimensions: ["memorySpan"], matchCondition: "low" },
  { title: "Lumosity / BrainHQ", type: "course", description: "Structured cognitive training programs with adaptive difficulty.", matchDimensions: ["overallScore"], matchCondition: "low" },
  { title: "Learn Chess or Go", type: "exercise", description: "Strategic board games that build pattern recognition and planning skills.", matchDimensions: ["logicScore"], matchCondition: "low" },
  { title: "The Art of Thinking Clearly", type: "book", description: "by Rolf Dobelli. 99 cognitive biases and how to avoid them.", matchDimensions: ["logicScore"], matchCondition: "high" },

  // Career suggestions based on profile
  { title: "Research Scientist", type: "career", description: "Roles in academic or industrial research. High openness + logical intelligence.", matchDimensions: ["openness", "logicalMathematical"], matchCondition: "high" },
  { title: "UX Designer", type: "career", description: "Human-centered design roles. High openness + spatial intelligence.", matchDimensions: ["openness", "spatial"], matchCondition: "high" },
  { title: "Counselor / Therapist", type: "career", description: "Mental health and coaching roles. High agreeableness + interpersonal intelligence.", matchDimensions: ["agreeableness", "interpersonal"], matchCondition: "high" },
  { title: "Entrepreneur / Founder", type: "career", description: "Startup leadership roles. High openness + extraversion.", matchDimensions: ["openness", "extraversion"], matchCondition: "high" },
  { title: "Software Engineer", type: "career", description: "Technical development roles. High conscientiousness + logical intelligence.", matchDimensions: ["conscientiousness", "logicalMathematical"], matchCondition: "high" },
  { title: "Project Manager", type: "career", description: "Operations and coordination roles. High conscientiousness + interpersonal intelligence.", matchDimensions: ["conscientiousness", "interpersonal"], matchCondition: "high" },
];

export function getRecommendations(scores: Record<string, number>, limit: number = 6): Recommendation[] {
  const highThreshold = 3.5;
  const lowThreshold = 2.5;

  const matched = recommendationDB.filter(rec => {
    return rec.matchDimensions.some(dim => {
      const score = scores[dim];
      if (score === undefined) return false;
      if (rec.matchCondition === "high") return score >= highThreshold;
      return score <= lowThreshold;
    });
  });

  const books = matched.filter(r => r.type === "book").slice(0, 3);
  const courses = matched.filter(r => r.type === "course").slice(0, 2);
  const exercises = matched.filter(r => r.type === "exercise").slice(0, 2);
  const careers = matched.filter(r => r.type === "career").slice(0, 2);

  return [...books, ...courses, ...exercises, ...careers].slice(0, limit);
}
