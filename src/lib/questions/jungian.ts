export type JungianFunctionKey = "ni" | "ne" | "si" | "se" | "ti" | "te" | "fi" | "fe";

export interface JungianQuestion {
  id: number;
  text: string;
  textZh: string;
  textJa: string;
  dimension: JungianFunctionKey;
}

export const jungianDimensions: Array<{ key: JungianFunctionKey; label: string; labelZh: string; labelJa: string }> = [
  { key: "ni", label: "Introverted Intuition (Ni)", labelZh: "内倾直觉 (Ni)", labelJa: "内向的直感 (Ni)" },
  { key: "ne", label: "Extraverted Intuition (Ne)", labelZh: "外倾直觉 (Ne)", labelJa: "外向的直感 (Ne)" },
  { key: "si", label: "Introverted Sensing (Si)", labelZh: "内倾感觉 (Si)", labelJa: "内向的感覚 (Si)" },
  { key: "se", label: "Extraverted Sensing (Se)", labelZh: "外倾感觉 (Se)", labelJa: "外向的感覚 (Se)" },
  { key: "ti", label: "Introverted Thinking (Ti)", labelZh: "内倾思考 (Ti)", labelJa: "内向的思考 (Ti)" },
  { key: "te", label: "Extraverted Thinking (Te)", labelZh: "外倾思考 (Te)", labelJa: "外向的思考 (Te)" },
  { key: "fi", label: "Introverted Feeling (Fi)", labelZh: "内倾情感 (Fi)", labelJa: "内向的感情 (Fi)" },
  { key: "fe", label: "Extraverted Feeling (Fe)", labelZh: "外倾情感 (Fe)", labelJa: "外向的感情 (Fe)" },
];

export const jungianQuestions: JungianQuestion[] = [
  { id: 1, dimension: "ni", text: "I often sense where a situation is heading before others do.", textZh: "我常常在别人之前感觉到事情的发展方向。", textJa: "私は他の人より先に物事の行方を感じ取ることがよくある。" },
  { id: 2, dimension: "ni", text: "I trust sudden insights that connect seemingly unrelated ideas.", textZh: "我信任把看似无关的想法联系起来的突然顿悟。", textJa: "無関係に見えるアイデアをつなぐ突然のひらめきを信じる。" },
  { id: 3, dimension: "ni", text: "I look for the deeper meaning behind events and symbols.", textZh: "我会寻找事件和符号背后的深层意义。", textJa: "出来事や記号の背後にある深い意味を探す。" },
  { id: 4, dimension: "ni", text: "I can picture a future outcome clearly in my mind.", textZh: "我能在脑海中清晰地看到未来的结果。", textJa: "未来の結果を頭の中で明確に描ける。" },
  { id: 5, dimension: "ni", text: "I often revisit a hunch until it becomes a clear direction.", textZh: "我常常反复琢磨一个预感，直到它变成明确的方向。", textJa: "予感を明確な方向になるまで繰り返し考え込む。" },
  { id: 6, dimension: "ne", text: "I enjoy brainstorming many possibilities at once.", textZh: "我喜欢同时头脑风暴出很多可能性。", textJa: "一度にたくさんの可能性をブレインストーミングするのが好きだ。" },
  { id: 7, dimension: "ne", text: "I see connections between ideas that others miss.", textZh: "我能看到别人忽略的想法之间的联系。", textJa: "他の人が見逃すアイデア同士のつながりに気づく。" },
  { id: 8, dimension: "ne", text: "I get energized by exploring new angles and fresh options.", textZh: "探索新角度和新选项会让我充满能量。", textJa: "新しい視点や選択肢を探ることで活力を得る。" },
  { id: 9, dimension: "ne", text: "I like to improvise and follow where the conversation leads.", textZh: "我喜欢即兴发挥，顺着对话自然延伸。", textJa: "即興で会話の流れに沿って進むのが好きだ。" },
  { id: 10, dimension: "ne", text: "I often ask “what if” and play with alternative futures.", textZh: "我经常问“如果……会怎样”，并玩味不同的未来。", textJa: "「もしも」をよく考え、別の未来を思い描く。" },
  { id: 11, dimension: "si", text: "I remember concrete details from past experiences vividly.", textZh: "我对过去经历中的具体细节记忆鲜明。", textJa: "過去の経験の具体的な詳細を鮮明に覚えている。" },
  { id: 12, dimension: "si", text: "I compare the present with what has worked before.", textZh: "我会把现在和过去有效的方法进行比较。", textJa: "現在を、以前うまくいった方法と比較する。" },
  { id: 13, dimension: "si", text: "I find comfort in familiar routines and stable processes.", textZh: "熟悉的流程和稳定的步骤让我安心。", textJa: "慣れ親しんだ流れや安定した手順に安心する。" },
  { id: 14, dimension: "si", text: "I keep a mental record of how things usually go.", textZh: "我会在脑中记录事情通常如何发展。", textJa: "物事が普段どう進むかを頭の中で記録している。" },
  { id: 15, dimension: "si", text: "I trust my hands-on memory more than abstract theory.", textZh: "比起抽象理论，我更相信自己的实操记忆。", textJa: "抽象的な理論よりも実際の記憶を信頼する。" },
  { id: 16, dimension: "se", text: "I notice changes in my surroundings quickly.", textZh: "我能很快注意到周围环境的变化。", textJa: "周囲の変化にすぐ気づく。" },
  { id: 17, dimension: "se", text: "I respond to the moment rather than planning every step.", textZh: "我更愿意对当下做出反应，而不是计划每一步。", textJa: "すべてを計画するよりも、その場に反応する。" },
  { id: 18, dimension: "se", text: "I enjoy hands-on activities and real-world experience.", textZh: "我喜欢动手实践和真实的体验。", textJa: "実際に体を動かす活動や現実の体験が好きだ。" },
  { id: 19, dimension: "se", text: "I pick up on visual, sound, and texture details easily.", textZh: "我容易捕捉到视觉、声音和质感的细节。", textJa: "視覚、音、質感の細部を捉えやすい。" },
  { id: 20, dimension: "se", text: "I act quickly when the situation demands immediate response.", textZh: "当情况需要立即反应时，我会迅速行动。", textJa: "即時の対応が必要な場面では素早く行動する。" },
  { id: 21, dimension: "ti", text: "I take ideas apart to check whether they are logically consistent.", textZh: "我会拆解想法，检查它们是否逻辑一致。", textJa: "アイデアを分解して論理的に一貫しているか確認する。" },
  { id: 22, dimension: "ti", text: "I prefer precise definitions over vague descriptions.", textZh: "比起模糊的描述，我更喜欢精确的定义。", textJa: "曖昧な説明よりも正確な定義を好む。" },
  { id: 23, dimension: "ti", text: "I build my own mental models before accepting an explanation.", textZh: "在接受一个解释前，我会先建立自己的心智模型。", textJa: "説明を受け入れる前に、自分なりのモデルを組み立てる。" },
  { id: 24, dimension: "ti", text: "I notice logical flaws in arguments quickly.", textZh: "我能很快发现论证中的逻辑漏洞。", textJa: "議論の論理的な欠陥にすぐ気づく。" },
  { id: 25, dimension: "ti", text: "I value internal consistency more than external approval.", textZh: "比起外界的认可，我更看重内在的一致性。", textJa: "外部からの承認よりも内面の一貫性を重視する。" },
  { id: 26, dimension: "te", text: "I organize work with clear steps and measurable outcomes.", textZh: "我用清晰的步骤和可衡量的结果来组织工作。", textJa: "明確な手順と測定可能な結果で仕事を整理する。" },
  { id: 27, dimension: "te", text: "I make decisions based on facts, efficiency, and results.", textZh: "我做决定时依据事实、效率和结果。", textJa: "事実、効率、結果に基づいて決断する。" },
  { id: 28, dimension: "te", text: "I like to assign roles and keep projects moving.", textZh: "我喜欢分配角色并推动项目前进。", textJa: "役割を割り当て、プロジェクトを前進させるのが好きだ。" },
  { id: 29, dimension: "te", text: "I measure progress with data rather than feelings.", textZh: "我更多用数据而非感觉来衡量进展。", textJa: "感情よりもデータで進捗を測る。" },
  { id: 30, dimension: "te", text: "I find satisfaction in making systems more efficient.", textZh: "让系统变得更高效会让我感到满足。", textJa: "仕組みを効率化することに満足を感じる。" },
  { id: 31, dimension: "fi", text: "I make choices that align with my core values.", textZh: "我的选择会与核心价值保持一致。", textJa: "自分の核となる価値観に沿って選択する。" },
  { id: 32, dimension: "fi", text: "I know clearly what feels right or wrong to me.", textZh: "我很清楚什么让我觉得对或错。", textJa: "自分にとって何が正しく、何が間違いかを明確に感じる。" },
  { id: 33, dimension: "fi", text: "I need authenticity in relationships and work.", textZh: "在关系和工作中，我需要真实感。", textJa: "人間関係や仕事に誠実さを求める。" },
  { id: 34, dimension: "fi", text: "I hold personal beliefs even when others disagree.", textZh: "即使别人不同意，我也会坚持个人信念。", textJa: "他の人が反対しても自分の信念を持ち続ける。" },
  { id: 35, dimension: "fi", text: "I value deep loyalty to people and causes I care about.", textZh: "我重视对在意的人和事的深度忠诚。", textJa: "大切な人やテーマへの深い忠誠を大切にする。" },
  { id: 36, dimension: "fe", text: "I notice how people are feeling in a group.", textZh: "我能察觉群体中每个人的情绪。", textJa: "集団の中の人の感情に気づく。" },
  { id: 37, dimension: "fe", text: "I adjust my tone to keep conversations harmonious.", textZh: "我会调整语气来保持对话和谐。", textJa: "会話を調和させるためにトーンを調整する。" },
  { id: 38, dimension: "fe", text: "I care about whether decisions feel fair to everyone.", textZh: "我在意决定是否对每个人都公平。", textJa: "決定がみんなにとって公平かどうかを気にする。" },
  { id: 39, dimension: "fe", text: "I respond to others’ needs even before they ask.", textZh: "即使别人不开口，我也会先回应他们的需要。", textJa: "頼まれる前から相手のニーズに応える。" },
  { id: 40, dimension: "fe", text: "I feel responsible for the emotional climate of my team.", textZh: "我觉得自己对团队的情绪氛围负有责任。", textJa: "チームの感情的な雰囲気に責任を感じる。" },
];
