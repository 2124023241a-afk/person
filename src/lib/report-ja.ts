// Japanese long-form content for values, EQ, and capability reports.
// Keyed by the same dimension keys used in the report engines.

export const VALUE_JA: Record<string, { title: string; description: string; actions: string[] }> = {
  selfDirection: {
    title: "自己決定",
    description: "独立した思考と自己主導の探求が、あなたの選択を動かします。",
    actions: ["自己主導の学びの時間を定期的に確保する。", "行き詰まったときは、まず自分の意見を持ってから合意を求める。"],
  },
  stimulation: {
    title: "刺激",
    description: "新しさと変化がエネルギーを回復させ、意欲を保ちます。",
    actions: ["毎週、小さな実験や新しい体験を予定に入れる。", "単調になる前にルーティンを変える。"],
  },
  hedonism: {
    title: "快楽",
    description: "楽しさと生活の質を高める体験を大切にしています。",
    actions: ["罪悪感なく楽しめる余暇を週に組み込む。", "小さな喜びに気づき、味わう時間を持つ。"],
  },
  achievement: {
    title: "達成",
    description: "挑戦的な目標と目に見える成果がやる気を生みます。",
    actions: ["期限を明確にした測定可能な挑戦目標を1つ設定する。", "進捗を公開して努力を見える化する。"],
  },
  power: {
    title: "権力",
    description: "影響力、リーダーシップ、尊重が「意味」の基準になります。",
    actions: ["小さなイニシアチブを率いる機会を探す。", "影響力を自分だけでなく周囲を高めるために使う。"],
  },
  security: {
    title: "安全",
    description: "安定と予測可能性が自信を持った決断を支えます。",
    actions: ["お金・健康・時間に小さな余裕を作る。", "大きな変化の前に、明確な判断基準を書く。"],
  },
  conformity: {
    title: "従順",
    description: "ルールと受け入れられた規範が秩序と信頼感を与えます。",
    actions: ["習慣ではなく信念で従うルールを明確にする。", "共有規範を壊さずに自分の境界を伝える。"],
  },
  tradition: {
    title: "伝統",
    description: "継続、儀式、受け継がれてきたものが帰属感を与えます。",
    actions: ["大切な家族の儀式を続けるか、作り直す。", "大切にしている伝統を次の世代に伝える。"],
  },
  benevolence: {
    title: "慈愛",
    description: "身近な人を大切にすることが意味の中心的な源です。",
    actions: ["最も大切な人のための時間を確保する。", "頼まれる前に率先して助ける。"],
  },
  universalism: {
    title: "普遍主義",
    description: "公平さ、平等、より広い世界を深く大切にしています。",
    actions: ["お金だけでなく時間やスキルで関心のある活動を支援する。", "持続可能な選択を1つ日常に取り入れる。"],
  },
};

export const EQ_JA: Record<string, { title: string; description: string; actions: string[] }> = {
  selfAwareness: {
    title: "自己認識",
    description: "感情に名前をつけ、それが決断にどう影響するか見えています。",
    actions: ["重要な場面の後に2行の感情ログをつける。", "反応する前に感情ときっかけを言葉にする。"],
  },
  emotionRegulation: {
    title: "感情調整",
    description: "失敗から回復し、反応ではなく応答を選べます。",
    actions: ["60秒のリセットを練習する：呼吸・名前付け・選択。", "ストレスの高い日は睡眠と運動を優先する。"],
  },
  empathy: {
    title: "共感",
    description: "相手の感情に気づき、伝え方を調整できます。",
    actions: ["解決策を出す前に、もう1つ質問する。", "聞いた内容を自分の言葉で繰り返す。"],
  },
  communication: {
    title: "コミュニケーション",
    description: "考えを明確に伝え、相手に合わせてメッセージを調整できます。",
    actions: ["要点を「結論→理由→例」で伝える。", "主要な考えを30秒で説明する練習をする。"],
  },
  conflictResolution: {
    title: "対立解決",
    description: "問題と人を分け、双方が納得する解決策を探せます。",
    actions: ["非難ではなく「私は」を主語にした表現を使う。", "交渉前に双方が望む結果を明確にする。"],
  },
  collaboration: {
    title: "協働",
    description: "調整が上手く、功績を分かち合い、チームの質を高めます。",
    actions: ["チームタスクで担当と期限を明確にする。", "週に1回、具体的な感謝や承認を伝える。"],
  },
};

export const CAP_JA: Record<string, { title: string; description: string; actions: string[] }> = {
  strength: { title: "筋力", description: "身体的強さが要求の高い日常タスクを支えます。", actions: ["週2回の筋力トレーニングを取り入れる。", "自重トレーニングで基礎体力をつくる。"] },
  endurance: { title: "持久力", description: "長い一日の中で活動とエネルギーを維持できます。", actions: ["週150分の中強度運動を目指す。", "ほとんどの日、20分の早歩きをする。"] },
  flexibility: { title: "柔軟性", description: "動作がスムーズで、こわばりがありません。", actions: ["運動後に主要な筋肉をストレッチする。", "毎朝5分の可動性ルーティンを追加する。"] },
  coordination: { title: "協調性", description: "身体動作を学ぶのが速く、バランスを保てます。", actions: ["季節ごとに新しいスポーツやスキルを1つ試す。", "毎日片足立ちのバランス練習をする。"] },
  vocabulary: { title: "語彙", description: "語彙力が読解と正確な表現を支えます。", actions: ["毎週、文脈の中で新しい単語を5つ学ぶ。", "毎週1本、密度の高い記事を読む。"] },
  expression: { title: "表現", description: "順序立てて明確に書き、話すことができます。", actions: ["毎日、構成を意識した短い文章を書く。", "概念を60秒で口頭説明する練習をする。"] },
  comprehension: { title: "理解", description: "密度の高い資料と行間の意味をつかめます。", actions: ["記事ごとに2文で要約する。", "長編ノンフィクションを定期的に読む。"] },
  planning: { title: "計画", description: "仕事を段階に分解し、締切を守れます。", actions: ["毎晩、明日の最重要3項目を書く。", "カレンダーに各ステップの時間を確保する。"] },
  focus: { title: "集中", description: "深く集中し、中断から素早く回復できます。", actions: ["1つのタスクに45分の集中ブロックを使う。", "深い仕事中はスマホを別の部屋に置く。"] },
  collaboration: { title: "協働", description: "チームメンバーと調整・コミュニケーションし、支えられます。", actions: ["グループタスクで役割と締切を明確にする。", "毎週、具体的な肯定的フィードバックを1つ伝える。"] },
  adaptability: { title: "適応", description: "計画や優先順位が変わっても素早く調整できます。", actions: ["定期的な節目で計画を見直す。", "条件が完璧でなくても小さなタスクを始める練習をする。"] },
};
