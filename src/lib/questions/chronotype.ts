export interface ChronotypeItem {
  id: number;
  text: string;
  morningness: boolean;
}

export const CHRONOTYPE_ITEMS: ChronotypeItem[] = [
  { id: 1, text: "I am at my best in the first few hours after waking.", morningness: true },
  { id: 2, text: "I feel alert and productive late in the evening.", morningness: false },
  { id: 3, text: "I naturally wake up early even without an alarm.", morningness: true },
  { id: 4, text: "My peak energy comes after 9 PM.", morningness: false },
  { id: 5, text: "I prefer morning meetings over evening events.", morningness: true },
  { id: 6, text: "I can stay focused until midnight without much effort.", morningness: false },
  { id: 7, text: "I go to bed early even on weekends.", morningness: true },
  { id: 8, text: "I feel groggy for a long time after waking.", morningness: false },
  { id: 9, text: "I would rather work out in the morning than at night.", morningness: true },
  { id: 10, text: "I am most creative at night.", morningness: false },
  { id: 11, text: "My internal clock naturally follows the sun.", morningness: true },
  { id: 12, text: "I frequently lose track of time and stay up late.", morningness: false },
];
