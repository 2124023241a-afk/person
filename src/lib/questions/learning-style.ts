export type LearningStyleKey = "visual" | "auditory" | "kinesthetic";

export interface LearningStyleItem {
  id: number;
  category: LearningStyleKey;
  text: string;
}

export const LEARNING_STYLE_CATEGORIES: Array<{ key: LearningStyleKey; label: string; labelZh: string; labelJa: string }> = [
  { key: "visual", label: "Visual", labelZh: "视觉型", labelJa: "視覚型" },
  { key: "auditory", label: "Auditory", labelZh: "听觉型", labelJa: "聴覚型" },
  { key: "kinesthetic", label: "Kinesthetic", labelZh: "动觉型", labelJa: "身体感覚型" },
];

export const LEARNING_STYLE_ITEMS: LearningStyleItem[] = [
  { id: 1, category: "visual", text: "I understand things better when I see a diagram or chart." },
  { id: 2, category: "visual", text: "I remember information by visualizing it as a picture." },
  { id: 3, category: "visual", text: "I prefer written instructions over spoken explanations." },
  { id: 4, category: "visual", text: "Colors and layouts help me remember content." },
  { id: 5, category: "auditory", text: "I remember things better when I hear them explained." },
  { id: 6, category: "auditory", text: "I often repeat information out loud to memorize it." },
  { id: 7, category: "auditory", text: "I enjoy learning through discussion and podcasts." },
  { id: 8, category: "auditory", text: "I can recall song lyrics and spoken conversations easily." },
  { id: 9, category: "kinesthetic", text: "I learn best when I can try things with my hands." },
  { id: 10, category: "kinesthetic", text: "I need movement or breaks to stay focused." },
  { id: 11, category: "kinesthetic", text: "I remember experiences better than explanations." },
  { id: 12, category: "kinesthetic", text: "I prefer hands-on practice over reading about it." },
];
