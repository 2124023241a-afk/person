export type DiscTrait = "D" | "I" | "S" | "C";

export interface DiscItem {
  id: number;
  leftTrait: DiscTrait;
  rightTrait: DiscTrait;
  leftEn: string;
  rightEn: string;
  leftZh: string;
  rightZh: string;
  leftJa: string;
  rightJa: string;
}

export const DISC_ITEMS: DiscItem[] = [
  { id: 1, leftTrait: "D", rightTrait: "I", leftEn: "I take charge when decisions stall.", rightEn: "I energize the group and keep momentum.", leftZh: "决策停滞时我会主动拍板。", rightZh: "我会带动气氛并保持推进。", leftJa: "決断が止まると私が主導します。", rightJa: "私はグループを盛り上げて勢いを保ちます。" },
  { id: 2, leftTrait: "D", rightTrait: "I", leftEn: "I push for immediate results.", rightEn: "I build enthusiasm for the direction.", leftZh: "我追求立刻见效的结果。", rightZh: "我擅长激发大家对方向的热情。", leftJa: "私は即時の結果を求めます。", rightJa: "私は方向性への熱意を育てます。" },
  { id: 3, leftTrait: "D", rightTrait: "I", leftEn: "I prefer direct challenge.", rightEn: "I prefer lively discussion.", leftZh: "我喜欢直接提出挑战。", rightZh: "我喜欢热烈的讨论。", leftJa: "私は直接的な挑戦を好みます。", rightJa: "私は活発な議論を好みます。" },
  { id: 4, leftTrait: "D", rightTrait: "I", leftEn: "I am comfortable making the final call.", rightEn: "I am comfortable winning people over.", leftZh: "我不怕做最终决定。", rightZh: "我擅长说服别人。", leftJa: "私は最終決定を下すことに抵抗がありません。", rightJa: "私は人を説得することに抵抗がありません。" },
  { id: 5, leftTrait: "D", rightTrait: "S", leftEn: "I move fast and expect others to keep up.", rightEn: "I keep a steady pace and support others.", leftZh: "我节奏快，也希望别人跟得上。", rightZh: "我保持稳定节奏，并支持他人。", leftJa: "私は速く動き、周囲にも合わせてほしいと思います。", rightJa: "私は安定したペースで周囲を支えます。" },
  { id: 6, leftTrait: "D", rightTrait: "S", leftEn: "I question the status quo.", rightEn: "I preserve what works.", leftZh: "我会质疑现状。", rightZh: "我会维护行之有效的东西。", leftJa: "私は現状に疑問を持ちます。", rightJa: "私は機能しているものを守ります。" },
  { id: 7, leftTrait: "D", rightTrait: "S", leftEn: "I take risks to win.", rightEn: "I protect stability.", leftZh: "我愿意冒险取胜。", rightZh: "我更看重稳定。", leftJa: "私は勝つためにリスクを取ります。", rightJa: "私は安定を守ります。" },
  { id: 8, leftTrait: "D", rightTrait: "S", leftEn: "I prefer bold targets.", rightEn: "I prefer realistic commitments.", leftZh: "我喜欢大胆的目标。", rightZh: "我喜欢现实的承诺。", leftJa: "私は大胆な目標を好みます。", rightJa: "私は現実的な約束を好みます。" },
  { id: 9, leftTrait: "D", rightTrait: "C", leftEn: "I make decisions quickly.", rightEn: "I verify details before deciding.", leftZh: "我决策很快。", rightZh: "我决策前会核对细节。", leftJa: "私は素早く決断します。", rightJa: "私は決断前に詳細を確認します。" },
  { id: 10, leftTrait: "D", rightTrait: "C", leftEn: "I prefer decisive action.", rightEn: "I prefer precise analysis.", leftZh: "我偏好果断行动。", rightZh: "我偏好精确分析。", leftJa: "私は断固たる行動を好みます。", rightJa: "私は正確な分析を好みます。" },
  { id: 11, leftTrait: "D", rightTrait: "C", leftEn: "I value speed over perfection.", rightEn: "I value accuracy over speed.", leftZh: "我重视速度胜过完美。", rightZh: "我重视准确胜过速度。", leftJa: "私は完璧よりスピードを重視します。", rightJa: "私はスピードより正確さを重視します。" },
  { id: 12, leftTrait: "D", rightTrait: "C", leftEn: "I challenge rules when they block results.", rightEn: "I follow rules to keep quality.", leftZh: "规则阻碍结果时我会挑战规则。", rightZh: "我会遵守规则以保证质量。", leftJa: "ルールが結果を妨げるときは挑戦します。", rightJa: "品質のためにルールを守ります。" },
  { id: 13, leftTrait: "I", rightTrait: "S", leftEn: "I enjoy new people and new audiences.", rightEn: "I enjoy trusted, familiar groups.", leftZh: "我喜欢新面孔和新受众。", rightZh: "我喜欢熟悉可信的群体。", leftJa: "私は新しい人や新しい聴衆が好きです。", rightJa: "私は信頼できる馴染みのグループが好きです。" },
  { id: 14, leftTrait: "I", rightTrait: "S", leftEn: "I share ideas openly.", rightEn: "I listen before speaking.", leftZh: "我乐于公开分享想法。", rightZh: "我开口前会先倾听。", leftJa: "私はアイデアを率直に共有します。", rightJa: "私は話す前にまず聞きます。" },
  { id: 15, leftTrait: "I", rightTrait: "S", leftEn: "I am expressive and animated.", rightEn: "I am calm and composed.", leftZh: "我表达丰富、充满活力。", rightZh: "我冷静而沉稳。", leftJa: "私は表現豊かで活発です。", rightJa: "私は穏やかで落ち着いています。" },
  { id: 16, leftTrait: "I", rightTrait: "S", leftEn: "I seek recognition.", rightEn: "I seek harmony.", leftZh: "我渴望被认可。", rightZh: "我追求和谐。", leftJa: "私は承認を求めます。", rightJa: "私は調和を求めます。" },
  { id: 17, leftTrait: "I", rightTrait: "C", leftEn: "I speak before fully analyzing.", rightEn: "I analyze before speaking.", leftZh: "我常常先开口再分析。", rightZh: "我习惯先分析再开口。", leftJa: "私は分析しきる前に話します。", rightJa: "私は話す前に分析します。" },
  { id: 18, leftTrait: "I", rightTrait: "C", leftEn: "I trust my read of people.", rightEn: "I trust the data.", leftZh: "我相信对人的直觉判断。", rightZh: "我相信数据。", leftJa: "私は人を見る直感を信じます。", rightJa: "私はデータを信じます。" },
  { id: 19, leftTrait: "I", rightTrait: "C", leftEn: "I prefer broad stories.", rightEn: "I prefer exact details.", leftZh: "我喜欢概括性的故事。", rightZh: "我喜欢精确的细节。", leftJa: "私は大きなストーリーを好みます。", rightJa: "私は正確な詳細を好みます。" },
  { id: 20, leftTrait: "I", rightTrait: "C", leftEn: "I adapt my message to the room.", rightEn: "I keep my message precise and consistent.", leftZh: "我会根据不同对象调整表达。", rightZh: "我保持表达精确一致。", leftJa: "私は相手に合わせてメッセージを変えます。", rightJa: "私はメッセージを正確に一貫させます。" },
  { id: 21, leftTrait: "S", rightTrait: "C", leftEn: "I prioritize people's comfort.", rightEn: "I prioritize correct process.", leftZh: "我优先照顾人的感受。", rightZh: "我优先保证流程正确。", leftJa: "私は人の快適さを優先します。", rightJa: "私は正しいプロセスを優先します。" },
  { id: 22, leftTrait: "S", rightTrait: "C", leftEn: "I accept change when everyone is ready.", rightEn: "I accept change when requirements are clear.", leftZh: "大家准备好时我才接受变化。", rightZh: "需求清晰时我才接受变化。", leftJa: "皆の準備ができてから変化を受け入れます。", rightJa: "要件が明確になってから変化を受け入れます。" },
  { id: 23, leftTrait: "S", rightTrait: "C", leftEn: "I build loyalty by consistency.", rightEn: "I build trust by competence.", leftZh: "我靠稳定一致建立忠诚。", rightZh: "我靠专业能力建立信任。", leftJa: "私は一貫性で忠誠を築きます。", rightJa: "私は能力で信頼を築きます。" },
  { id: 24, leftTrait: "S", rightTrait: "C", leftEn: "I prefer predictable routines.", rightEn: "I prefer documented standards.", leftZh: "我喜欢可预测的日常流程。", rightZh: "我喜欢有文档的标准。", leftJa: "私は予測しやすいルーティンを好みます。", rightJa: "私は文書化された標準を好みます。" },
];
