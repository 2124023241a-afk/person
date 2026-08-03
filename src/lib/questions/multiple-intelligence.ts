export interface MIQuestion {
  id: number;
  text: string;
  dimension: "linguistic" | "logicalMathematical" | "spatial" | "musical" | "bodilyKinesthetic" | "interpersonal" | "intrapersonal" | "naturalistic";
}

export const miQuestions: MIQuestion[] = [
  // Linguistic (5 items)
  { id: 1, text: "I can explain a complex concept to someone unfamiliar with the topic so that they fully understand it.", dimension: "linguistic" },
  { id: 2, text: "I notice subtle differences in meaning when words with similar definitions are used in different contexts.", dimension: "linguistic" },
  { id: 3, text: "I find it natural to organize my thoughts into structured arguments when writing or speaking.", dimension: "linguistic" },
  { id: 4, text: "I enjoy deconstructing the rhetorical strategies authors use to persuade their readers.", dimension: "linguistic" },
  { id: 5, text: "People often ask me to proofread or edit their important communications before sending.", dimension: "linguistic" },

  // Logical-Mathematical (5 items)
  { id: 6, text: "When presented with data, my first instinct is to look for patterns, trends, or anomalies.", dimension: "logicalMathematical" },
  { id: 7, text: "I can mentally estimate quantitative outcomes with reasonable accuracy before doing formal calculations.", dimension: "logicalMathematical" },
  { id: 8, text: "I enjoy breaking complex problems into smaller, logically sequential steps to solve them.", dimension: "logicalMathematical" },
  { id: 9, text: "I notice logical inconsistencies in arguments that others seem to accept without question.", dimension: "logicalMathematical" },
  { id: 10, text: "I prefer making decisions based on systematic analysis rather than intuition or gut feeling.", dimension: "logicalMathematical" },

  // Spatial (5 items)
  { id: 11, text: "I can clearly visualize how a room would look with different furniture arrangements before moving anything.", dimension: "spatial" },
  { id: 12, text: "When reading assembly instructions, I rely primarily on the diagrams rather than the written steps.", dimension: "spatial" },
  { id: 13, text: "I can navigate unfamiliar cities using mental maps after briefly studying a physical map.", dimension: "spatial" },
  { id: 14, text: "I notice subtle asymmetries or misalignments in visual designs that others overlook.", dimension: "spatial" },
  { id: 15, text: "I can mentally rotate three-dimensional objects and accurately predict how they would look from different angles.", dimension: "spatial" },

  // Musical (5 items)
  { id: 16, text: "I can identify individual instruments within a complex orchestral or band arrangement.", dimension: "musical" },
  { id: 17, text: "I notice when ambient sounds in my environment form rhythmic or melodic patterns.", dimension: "musical" },
  { id: 18, text: "I can recall melodies with enough precision to hum or sing them accurately hours after hearing them.", dimension: "musical" },
  { id: 19, text: "I intuitively understand the emotional intent behind a piece of music, even without lyrics.", dimension: "musical" },
  { id: 20, text: "I can keep a steady beat while simultaneously performing a different rhythmic pattern.", dimension: "musical" },

  // Bodily-Kinesthetic (5 items)
  { id: 21, text: "I learn physical skills significantly faster than most people after watching a demonstration.", dimension: "bodilyKinesthetic" },
  { id: 22, text: "I have precise control over my body movements, which helps in activities requiring fine motor skills.", dimension: "bodilyKinesthetic" },
  { id: 23, text: "I can accurately gauge the physical effort required to accomplish a task before attempting it.", dimension: "bodilyKinesthetic" },
  { id: 24, text: "I express ideas or emotions more effectively through physical movement than through words.", dimension: "bodilyKinesthetic" },
  { id: 25, text: "I can maintain focus during physically demanding tasks for longer than most people I know.", dimension: "bodilyKinesthetic" },

  // Interpersonal (5 items)
  { id: 26, text: "I can accurately gauge the emotional temperature of a room within moments of entering it.", dimension: "interpersonal" },
  { id: 27, text: "I am usually the person others turn to when they need to navigate a difficult conversation.", dimension: "interpersonal" },
  { id: 28, text: "I can predict how different people will react to the same piece of news before it is delivered.", dimension: "interpersonal" },
  { id: 29, text: "I naturally adapt my communication style to match the person I am speaking with, without conscious effort.", dimension: "interpersonal" },
  { id: 30, text: "I derive genuine satisfaction from helping two people with opposing views find a workable compromise.", dimension: "interpersonal" },

  // Intrapersonal (5 items)
  { id: 31, text: "I have a clear understanding of what triggers my stress and have developed effective coping strategies.", dimension: "intrapersonal" },
  { id: 32, text: "I regularly reflect on my past decisions to understand what drove them and how I can improve.", dimension: "intrapersonal" },
  { id: 33, text: "I can accurately articulate my core values and how they influence my daily choices.", dimension: "intrapersonal" },
  { id: 34, text: "I recognize when my emotional state is affecting my judgment and can consciously compensate for it.", dimension: "intrapersonal" },
  { id: 35, text: "I have a well-defined sense of purpose that guides my long-term personal and professional decisions.", dimension: "intrapersonal" },

  // Naturalistic (5 items)
  { id: 36, text: "I can identify subtle changes in an ecosystem or environment that others might not notice.", dimension: "naturalistic" },
  { id: 37, text: "I understand the interconnected relationships between different species within a local habitat.", dimension: "naturalistic" },
  { id: 38, text: "I can classify plants or animals into meaningful categories based on their observable characteristics.", dimension: "naturalistic" },
  { id: 39, text: "I feel a deep sense of connection to natural environments that goes beyond aesthetic appreciation.", dimension: "naturalistic" },
  { id: 40, text: "I notice seasonal patterns and can predict natural phenomena based on environmental cues.", dimension: "naturalistic" },
];

export const miDimensions = [
  { key: "linguistic", label: "Linguistic Intelligence", labelZh: "语言智能", labelJa: "言語的知能" },
  { key: "logicalMathematical", label: "Logical-Mathematical Intelligence", labelZh: "逻辑数学智能", labelJa: "論理数学的知能" },
  { key: "spatial", label: "Spatial Intelligence", labelZh: "空间智能", labelJa: "空間的知能" },
  { key: "musical", label: "Musical Intelligence", labelZh: "音乐智能", labelJa: "音楽的知能" },
  { key: "bodilyKinesthetic", label: "Bodily-Kinesthetic Intelligence", labelZh: "身体运动智能", labelJa: "身体運動的知能" },
  { key: "interpersonal", label: "Interpersonal Intelligence", labelZh: "人际智能", labelJa: "対人的知能" },
  { key: "intrapersonal", label: "Intrapersonal Intelligence", labelZh: "内省智能", labelJa: "内省的知能" },
  { key: "naturalistic", label: "Naturalistic Intelligence", labelZh: "自然观察智能", labelJa: "自然観察的知能" },
];
