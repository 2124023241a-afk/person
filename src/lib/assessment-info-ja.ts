import type { AssessmentInfo } from "./assessment-info.ts";

const DISCLAIMER_JA =
  "MindQuestの結果は個人の成長と自己振り返りのためのものであり、臨床・診断・採用選考を目的としたものではありません。重要な人生の判断に使用しないでください。";

export const BIG_FIVE_INFO_JA: AssessmentInfo = {
  key: "big-five",
  name: "ビッグファイブ性格検査",
  subtitle: "OCEANモデル",
  framework: "ビッグファイブ分類（開放性、誠実性、外向性、協調性、神経症的傾向／感情の安定性）",
  items: "52項目：50項目が採点対象（各次元10項目）で、2項目の注意力チェックを含む5段階評価。逆転項目あり。",
  scoring: "各次元は項目の平均（1-5）を取り、0-100点に換算して表示します。百分位は理論的な一般集団モデル（正規分布、平均3.0、標準偏差0.85）に基づきます。",
  validity: "国際性格項目プール（IPIP）の枠組みと多数のビッグファイブ研究に基づき、項目は独自に翻案しています。ビッグファイブは心理学で最も広く検証された性格分類の一つです。自己報告は現在の自己認識を反映し、気分や状況によって変化することがあります。",
  limitations: [
    "自己報告は社会的望ましさや自己認識の限界による偏りを受ける可能性があります。",
    "地域の常模サンプルはまだ収集されていないため、百分位は検証済みの常模集団ではなく理論モデルを反映します。",
    "結果は固定された特性ではなく現在の傾向を示すもので、臨床・診断ツールではありません。",
  ],
  references: [
    "Goldberg, L. R. (1999). A broad-bandwidth, public-domain, personality inventory measuring the lower-level facets of several five-factor models.",
    "John, O. P., & Srivastava, S. (1999). The Big Five trait taxonomy: History, measurement, and theoretical perspectives.",
    "International Personality Item Pool (IPIP), ipip.ori.org.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const MI_INFO_JA: AssessmentInfo = {
  key: "multiple-intelligence",
  name: "多重知能検査",
  subtitle: "ガードナーの理論",
  framework: "ハワード・ガードナーの多重知能理論（8つの次元）",
  items: "40の自己報告項目（8つの知能次元につき5項目）、5段階評価。",
  scoring: "各次元は項目の平均（1-5）を取り、0-100点に換算します。スコアが高いほど自己報告による選好が強いことを示します。",
  validity: "ガードナーの枠組み（1983）に基づきます。これは自己報告による選好インベントリであり、検証済みの能力テストではなく、あなたが好み、自分と重ね合わせる知的スタイルを反映します。振り返りと学習の出発点として最適ですが、一般知能の測定ではありません。",
  limitations: [
    "自己報告は客観的な能力よりも選好と自己概念を測定します。",
    "多重知能は記述的な枠組みであり、知能テストとして心理測定的に検証されていません。",
    "結果は方向性・探索的なものであり、診断ではありません。",
  ],
  references: [
    "Gardner, H. (1983). Frames of Mind: The Theory of Multiple Intelligences. Basic Books.",
    "Gardner, H. (1999). Intelligence Reframed: Multiple Intelligences for the 21st Century. Basic Books.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const COGNITIVE_INFO_JA: AssessmentInfo = {
  key: "cognitive",
  name: "認知能力テスト",
  subtitle: "推論 + 記憶 + 速度",
  framework: "マトリックス推理、作業記憶（桁スパン）、処理速度（記号コーディング）",
  items: "制限時間付きマトリックス推理24問（各45秒）、順方向・逆方向の桁スパン作業記憶課題、制限時間付き記号比較24問、言語推理20問、数理推理20問。",
  scoring: "総合スコアは5つの下位テストを加重した組み合わせです：マトリックス推理25%、作業記憶20%、処理速度15%、言語推理20%、数理推理20%。IQ類似スケール（70-140）はこの短いスクリーニングからの線形投影であり、標準化されたIQスコアではありません。",
  validity: "下位テストは確立された心理測定パラダイム（マトリックス推理：レーヴンの漸進的マトリックス様式、桁スパン：WAIS桁スパン、記号コーディング：WAISコーディング）を翻案したものです。簡易スクリーニングとして個人のベンチマークには有用ですが、フルレングスの標準化テストより信頼性は低くなります。",
  limitations: [
    "IQ類似の推定値は短いスクリーニングからの線形投影であり、臨床的に標準化されたIQスコアではありません。",
    "項目数が少ないため測定の信頼性は限られます。",
    "練習効果が再テストのスコアを押し上げることがあり、動機・疲労・集中力が成績に影響します。",
    "臨床・教育・雇用上の判断には適していません。",
  ],
  references: [
    "Raven, J. C. (1938). Progressive Matrices: A perceptual test of intelligence. H. K. Lewis.",
    "Wechsler, D. (2008). WAIS-IV Administration and Scoring Manual. Pearson.",
    "Conway, A. R. A., et al. (2005). Working memory span tasks: A methodological review and user's guide.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const VALUES_INFO_JA: AssessmentInfo = {
  key: "values",
  name: "価値観・動機検査",
  subtitle: "シュワルツの価値理論",
  framework: "シュワルツの基本的価値理論（10の価値タイプ）",
  items: "40の独自自己報告項目（価値タイプごとに4項目）、5段階評価。",
  scoring: "各価値タイプは項目の平均（1-5）を取り、0-100点に換算します。スコアが高いほど個人の優先度が強いことを示します。",
  validity: "価値を動機・意思決定・行動と結びつけるシュワルツの理論に着想を得ています。項目はMindQuestの独自翻案であり、結果は固定された特性ではなく現在の優先度を反映し、自己振り返りと計画に最適です。",
  limitations: [
    "価値観は状況に左右され、ライフステージや役割によって変化することがあります。",
    "項目セットは独自翻案であり、検証済みのシュワルツ価値調査ではありません。",
    "結果は相対的な優先度を示すもので、臨床・診断的な結論ではありません。",
  ],
  references: [
    "Schwartz, S. H. (1992). Universals in the content and structure of values.",
    "Schwartz, S. H. (2012). An overview of the Schwartz theory of basic values.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const EQ_INFO_JA: AssessmentInfo = {
  key: "eq",
  name: "感情的・社会的コンピテンス",
  subtitle: "EQスキルプロフィール",
  framework: "感情的・社会的コンピテンスモデル（自己認識、感情調整、共感、コミュニケーション、対立解決、協働）",
  items: "30の独自自己報告項目（各スキル5項目）、5段階評価。",
  scoring: "各スキルは項目の平均（1-5）を取り、0-100点に換算します。スコアが高いほど現在のコンピテンスが高いことを示します。",
  validity: "広く使われる感情知能・社会的スキルのモデル（ゴールマン、バーオン、社会情動的学習研究）を統合した枠組みです。項目はMindQuestの独自翻案であり、結果は自己認識されたスキルを反映し、認定EQスコアではなく成長の出発点として最適です。",
  limitations: [
    "自己報告は認識されたコンピテンスを測定するため、観察される行動と異なる場合があります。",
    "項目セットは独自翻案であり、商業的に検証されたEQツールではありません。",
    "スキルは練習で向上するため、結果は固定された特性ではありません。",
  ],
  references: [
    "Goleman, D. (1995). Emotional Intelligence: Why It Can Matter More Than IQ.",
    "Bar-On, R. (2006). The Bar-On model of emotional-social intelligence.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const CAPABILITY_INFO_JA: AssessmentInfo = {
  key: "capability",
  name: "総合能力プロフィール",
  subtitle: "身体 · 言語 · 仕事",
  framework: "体力、言語使用、仕事の遂行にわたる日常能力モデル",
  items: "33の独自自己報告項目に加え、任意の身体ベースライン（身長、体重、年齢、睡眠、運動、1日の歩数）。",
  scoring: "各能力は項目の平均（1-5）を取り、0-100点に換算します。身体項目は入力値をそのまま表示し、常模計算には使用しません。",
  validity: "体力、リテラシー、仕事遂行の研究における日常パフォーマンスの概念を翻案した枠組みです。項目はMindQuestの独自翻案であり、結果は自己認識された能力を反映し、認定ではなく目標設定に最適です。",
  limitations: [
    "自己報告による能力は測定されたパフォーマンスと異なる場合があります。",
    "身体項目はユーザー入力であり、デバイスや臨床測定で検証されていません。",
    "結果は方向性のあるもので、診断ではありません。",
  ],
  references: [
    "World Health Organization. Physical activity fact sheets.",
    "OECD. Adult literacy and work skills frameworks (PIAAC).",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const MBTI_INFO_JA: AssessmentInfo = {
  key: "mbti",
  name: "MBTI選好指標",
  subtitle: "4つの選好ペア",
  framework: "ユングの選好ペア：外向・内向、感覚・直感、思考・感情、判断・知覚",
  items: "64の独自項目（選好ペアごとに16項目、各極8項目）、5段階評価。",
  scoring: "各極は項目の平均（1-5）を取ります。各ペアの高い方の極が4文字タイプを構成し、選好の強さが明瞭度として示されます。",
  validity: "MBTIは人気のある自己記述フレームワークですが、タイプ分類としての学術的信頼性・妥当性には限界があります。この結果は現在の自己報告による選好を反映し、能力や臨床カテゴリーではありません。振り返り、コミュニケーションスタイル、キャリア探索に最適です。",
  limitations: [
    "MBTIタイプは科学的に検証された性格タイプではなく、時期や状況によって異なる結果になることがあります。",
    "4文字タイプは連続的な選好の単純化です。",
    "結果は自己報告の選好であり、能力・診断・採用推奨ではありません。",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Boyle, G. J. (1995). Myers-Briggs Type Indicator (MBTI): Some psychometric limitations.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const RESILIENCE_INFO_JA: AssessmentInfo = {
  key: "resilience",
  name: "成長・レジリエンスプロフィール",
  subtitle: "マインドセット · 学習 · 回復 · 粘り強さ",
  framework: "成長マインドセット（Dweck）、学習敏捷性、心理的レジリエンス、グリット／粘り強さの研究（Duckworth）",
  items: "30の独自項目：28項目が採点対象（各次元7項目）で、2項目の注意力チェックを含む5段階評価、逆転項目あり。",
  scoring: "各次元は項目の平均（1-5）を取り、0-100点に換算します。注意力、回答のばらつき、逆転項目間の矛盾をチェックします。",
  validity: "項目は成長マインドセット、学習敏捷性、レジリエンス、グリットの公表された構成概念に基づく独自翻案です。信念と対処パターンを測定する自己報告であり、客観的な能力テストではありません。結果は現在の自己認識を反映し、意図的な練習の出発点として最適です。",
  limitations: [
    "自己報告は気分、社会的望ましさ、自己認識の限界の影響を受けることがあります。",
    "地域の常模サンプルはまだ収集されていないため、検証済みの常模集団ではなく理論モデルを使用します。",
    "結果は現在の信念と習慣を示すもので、固定された特性ではなく、臨床・診断ツールでもありません。",
  ],
  references: [
    "Dweck, C. S. (2006). Mindset: The New Psychology of Success.",
    "Duckworth, A. L., Peterson, C., Matthews, M. D., & Kelly, D. R. (2007). Grit: Perseverance and passion for long-term goals.",
    "Connor, K. M., & Davidson, J. R. T. (2003). Development of a new resilience scale.",
    "DeRue, D. S., Ashford, S. J., & Myers, C. G. (2012). Learning agility: In search of conceptual clarity and theoretical grounding.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const LIFESTYLE_INFO_JA: AssessmentInfo = {
  key: "lifestyle",
  name: "エネルギー・ライフスタイルプロフィール",
  subtitle: "睡眠 · 活動 · 回復 · 負荷",
  framework: "エネルギー管理とライフスタイル医学：睡眠時間の推奨（全米睡眠財団）、WHOの身体活動ガイドライン（MET分）、回復科学、持続可能な仕事量。",
  items: "睡眠、身体活動、座位時間、回復習慣、ストレス日数、労働時間、スクリーン時間をカバーする15の定量的入力。",
  scoring: "睡眠・活動・回復・負荷は公開された参照基準（睡眠7-9時間、週約600MET分、WHO運動ガイドライン、持続可能な仕事量）に対して各0-100点で採点され、エネルギー指数は4つの加重組み合わせです。",
  validity: "スコアは心理測定尺度ではなくベンチマーク計算です。最近の自己報告行動を反映するため、正確さは正直な報告に依存します。参照範囲は公衆衛生ガイダンスに従い、臨床評価ではありません。",
  limitations: [
    "すべての入力は自己報告であり、客観的に測定された行動と異なる場合があります。",
    "参照範囲は集団レベルのガイドラインであり、個人の医療アドバイスではありません。",
    "1回のスナップショットでは季節・病気・ライフステージの変化を捉えられません。",
  ],
  references: [
    "Bull, F. C., et al. (2020). World Health Organization 2020 guidelines on physical activity and sedentary behaviour.",
    "Hirshkowitz, M., et al. (2015). National Sleep Foundation's sleep time duration recommendations.",
    "Tremblay, M. S., et al. (2017). Sedentary Behavior Research Network definition and guidance.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const FINANCIAL_INFO_JA: AssessmentInfo = {
  key: "financial",
  name: "ファイナンシャルヘルスプロフィール",
  subtitle: "緊急余力 路 キャッシュフロー 路 保障 路 資産形成",
  framework: "緊急資金・キャッシュフローの持続性・保障カバレッジ・長期的な資産形成行動に関する財務健全性の基準",
  items: "緊急資金、貯蓄率、負債収入比率、毎月の余剰、収入の安定性、家計簿、保険、緊急時計画、金銭的ストレス、分散投資、長期計画、老後計画をカバーする12項目の数値入力。",
  scoring: "各指標は一般的な財務健全性の基準（緊急資金3〜6ヶ月、貯蓄率20%、負債収入比率50%未満など）に照らして0-100点で算出します。財務健全性指数は4つの指標の加重平均です。回答のばらつきと範囲も品質チェックされます。",
  validity: "スコアは一般的なパーソナルファイナンスの推奨に基づく基準計算であり、心理尺度ではありません。直近の自己申告行動を反映するため、正確さは正直な回答に依存します。教育と自己振り返りのためのもので、資産運用・法律・投資の助言ではありません。",
  limitations: [
    "入力はすべて自己申告で、銀行の明細や実際の支出と異なる場合があります。",
    "基準範囲は一般的な目安であり、個人向けの財務アドバイスではありません。",
    "1回のスナップショットでは収入ショックや家庭環境、地域の生活費を反映できません。",
  ],
  references: [
    "Consumer Financial Protection Bureau. Your Money, Your Goals: Financial empowerment toolkit.",
    "Fernandez-Lopez, S., et al. (2015). A framework for financial health.",
    "OECD/INFE. International survey of adult financial literacy competencies.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const DECISION_INFO_JA: AssessmentInfo = {
  key: "decision",
  name: "判断キャリブレーションと時間選好",
  subtitle: "判断 · キャリブレーション · 忍耐",
  framework: "確率キャリブレーション研究と時間（遅延）割引モデル",
  items: "50-100%の確信度評価付き一般知識問題8問と、時間選好の選択ペア7組。",
  scoring: "正答率が正確性、キャリブレーションはブライアスコア換算、過信は平均確信度から正確性を引いた値、時間選好は遅延（忍耐）選択の割合です。",
  validity: "キャリブレーション課題は確信度が実際の正確性と一致するかを測定し、現実的な見積もりと判断品質の重要な予測因子です。遅延割引は即時報酬と遅延報酬への選好を捉え、計画と長期目標の持続に関連します。スコアはスナップショットであり、臨床評価ではありません。",
  limitations: [
    "一般知識問題は専門知識のテストではなく判断スタイルの代理指標です。",
    "確信度と時間選好は気分、状況、問題内容によって変化します。",
    "結果は方向性・教育的なもので、診断ではありません。",
  ],
  references: [
    "Lichtenstein, S., Fischhoff, B., & Phillips, L. D. (1982). Calibration of probabilities: The state of the art to 1980.",
    "Brier, G. W. (1950). Verification of forecasts expressed in terms of probability.",
    "Frederick, S., Loewenstein, G., & O'Donoghue, T. (2002). Time discounting and time preference: A critical review.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const CRITICAL_THINKING_INFO_JA: AssessmentInfo = {
  key: "critical-thinking",
  name: "批判的思考評価",
  subtitle: "前提 · 演繹 · 推論 · 論証評価",
  framework: "ワトソン・グレイザー様式の推理課題（前提、演繹、推論、論証評価）",
  items: "独自作成12問：各サブテスト3問。短い職場シナリオと2〜3つの回答選択肢。",
  scoring: "各サブテストは正答率、全体スコアは12問全体の正答率です。スコアは推理のスナップショットであり、IQ推定ではありません。",
  validity: "このタイプの批判的思考課題は高等教育と職業選抜で分析推理を評価するために広く使われています。項目はワトソン・グレイザー形式の独自翻案であり、1回のパフォーマンスサンプルを測定し、練習によって向上し得ます。",
  limitations: [
    "短い形式は検証済みの選抜ツールではなく、おおまかなスナップショットです。",
    "成績は集中力、読解速度、英語・中国語・日本語の表現への慣れに影響されます。",
    "結果は教育的・方向性を示すもので、診断や採用選考の結果ではありません。",
  ],
  references: [
    "Watson, G., & Glaser, E. M. (1980). Watson-Glaser Critical Thinking Appraisal manual.",
    "Ennis, R. H. (1989). Critical thinking and subject specificity: Clarification and needed research.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const DISC_INFO_JA: AssessmentInfo = {
  key: "disc",
  name: "職場の行動スタイル",
  subtitle: "DISC着想 · D · I · S · C",
  framework: "DISC行動スタイルの概念（支配、影響、安定、慎重）を独自項目で翻案",
  items: "6つのスタイル組み合わせを均等にカバーする24組の強制選択ペア。",
  scoring: "各スタイルは12点満点中そのスタイルを選んだ割合を0-100で表示します。支配的スタイルは最高得点、バランスは上位2つの差を反映します。",
  validity: "DISC様式のモデルはオンボーディングとチームコミュニケーションで観察可能な仕事の選好を記述するために広く使われています。項目は独自翻案であり、結果は性格病理や職務遂行ではなく好まれる行動スタイルを記述します。",
  limitations: [
    "強制選択の選好は文脈や時期によって変化します。",
    "スタイルラベルはコミュニケーションに役立ちますが、採用判断や臨床使用には適していません。",
    "結果は教育的・方向性を示すもので、診断ではありません。",
  ],
  references: [
    "Marston, W. M. (1928). Emotions of Normal People.",
    "Sugerman, J., Scullard, M., & Wilhelm, E. (2011). The 8 Dimensions of Leadership: DISC Strategies for Becoming a Better Leader.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const SJT_INFO_JA: AssessmentInfo = {
  key: "sjt",
  name: "職場の状況判断テスト",
  subtitle: "実際の仕事場面でどのように行動するか",
  framework: "採用と育成で使われる状況判断テスト（SJT）",
  items: "コミュニケーション、対立、遂行、協働、顧客対応、委任をカバーする6つの仕事場面、各4つの選択肢。",
  scoring: "各場面は効果的な職場行動の専門家合意に基づく最良回答キーを持ちます。総合スコアは最良回答の割合、領域スコアは選択が最も強い場面を示します。",
  validity: "SJTは典型的な自己報告尺度よりも職場行動をよく予測します。具体的な状況で実際に何をするかを問うためです。スコアは現在の判断傾向を反映し、固定された特性や知識ではありません。教育的・開発的であり、採用の判定ではありません。",
  limitations: [
    "最良回答は典型的な職場文脈の合意に基づきます。特定の組織では別の回答も効果的な場合があります。",
    "場面は短く、完全な組織コンテクストを捉えることはできません。",
    "結果は方向性のあるもので、臨床・採用選考ツールではありません。",
  ],
  references: [
    "Weekley, J. A., & Ployhart, R. E. (2006). Situational Judgment Tests: Theory, Measurement, and Application.",
    "Christian, M. S., Edwards, B. D., & Bradley, J. C. (2010). Situational judgment tests: Constructs assessed and a meta-analysis of their criterion-related validities.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const WELLBEING_INFO_JA: AssessmentInfo = {
  key: "wellbeing",
  name: "ストレス・ウェルビーイングプロフィール",
  subtitle: "ストレス · 満足 · 意味 · 感情",
  framework: "知覚ストレス尺度（PSS）様式、生活満足度尺度（SWLS）様式、意味の存在項目、ポジティブ・ネガティブ感情項目",
  items: "30の翻案項目：ストレス10、生活満足度5、意味5、感情10。",
  scoring: "各次元は0-100点で採点し、素点も参照用に保持します。ウェルビーイング指数はストレス、満足度、意味、感情バランスの加重組み合わせです。",
  validity: "項目は広い研究支援のある公表尺度に基づく独自翻案です。スコアは最近の自己認識を反映し、参照範囲は集団レベルのガイドであり、臨床的な閾値ではありません。",
  limitations: [
    "自己報告は気分や最近の出来事によって変動します。",
    "翻案項目は元の検証済み尺度と異なる場合があります。",
    "参照範囲は方向性のためのもので、診断ではありません。",
  ],
  references: [
    "Cohen, S., Kamarck, T., & Mermelstein, R. (1983). A global measure of perceived stress.",
    "Diener, E., Emmons, R. A., Larsen, R. J., & Griffin, S. (1985). The Satisfaction With Life Scale.",
    "Steger, M. F., Frazier, P., Oishi, S., & Kaler, M. (2006). The Meaning in Life Questionnaire.",
    "Watson, D., Clark, L. A., & Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const INTERPERSONAL_INFO_JA: AssessmentInfo = {
  key: "interpersonal",
  name: "対人・協働プロフィール",
  subtitle: "共感 · 対立スタイル · チーム適合",
  framework: "共感の次元（視点取得、共感的関心、個人的苦痛、ファンタジー）と対立処理モード（競争、協働、妥協、回避、同調）",
  items: "22の翻案項目：共感12、対立スタイル10、5段階評価、逆転項目あり。",
  scoring: "各共感次元と対立スタイルは項目の平均を取り、0-100点で表示します。支配的な対立スタイルは最高得点のスタイル、スタイルバランスは上位2つの差です。",
  validity: "項目は対人反応性と対立モードの文献に基づく独自翻案です。共感は多次元的で状況依存的であり、対立スタイルに良し悪しはなく適合度が異なります。スコアは方向性のある自己報告であり、臨床・採用の判定ではありません。",
  limitations: [
    "自己報告の共感は観察可能な行動と異なる場合があります。",
    "対立スタイルは状況と関係性の権力構造に強く依存します。",
    "結果は探索的・教育的なもので、診断ではありません。",
  ],
  references: [
    "Davis, M. H. (1983). Measuring individual differences in empathy: Evidence for a multidimensional approach.",
    "Thomas, K. W., & Kilmann, R. H. (1974). Thomas-Kilmann Conflict Mode Instrument.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const RISK_INFO_JA: AssessmentInfo = {
  key: "risk",
  name: "多領域リスク態度",
  subtitle: "財務 · 健康 · 娯楽 · 社交 · 倫理",
  framework: "領域固有のリスクテイキング（DOSPERT様式）モデル：リスク態度を生活領域ごとに分けて測定",
  items: "財務、健康・安全、娯楽、社交、倫理の5領域それぞれ5項目、合計20の翻案された可能性項目。",
  scoring: "各領域は行動する可能性の平均を取り、0-100点で表示します。全体のリスク態度は5領域の平均です。",
  validity: "領域を分けることは重要です。お金には慎重でも社交的には大胆な人がいます。スコアは自己報告の可能性であり、観察された行動ではなく、自己認識のための方向性を示します。",
  limitations: [
    "可能性の評価は仮想的であり、実際の選択と異なる場合があります。",
    "状況、資産、文化がリスクテイキングに強く影響します。",
    "結果は探索的なもので、臨床・投資アドバイスではありません。",
  ],
  references: [
    "Weber, E. U., Blais, A.-R., & Betz, N. E. (2002). A domain-specific risk-attitude scale.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const COGNITIVE_LAB_INFO_JA: AssessmentInfo = {
  key: "cognitive-lab",
  name: "認知ラボ",
  subtitle: "Stroop · SART · 抽象的推論",
  framework: "実行制御（Stroop）、持続的注意（SART様式のgo/no-go）、抽象的系列推論",
  items: "Stroop試行12回、SART試行24回、抽象的推論6問。反応時間も記録します。",
  scoring: "Stroopスコアは正確性と速度を組み合わせ、SARTスコアは誤反応と見逃しを減点し、推論スコアは正確性と時間を組み合わせます。総合スコアはこれら3課題を加重します。",
  validity: "これらは自己報告ではなく客観的なパフォーマンス課題です。結果は疲労、練習、注意の影響を受けるため、反復測定による個人内ベースラインとして最適です。",
  limitations: [
    "短いラボセッションはスクリーニングのスナップショットであり、臨床的神経心理テストではありません。",
    "反応時間はデバイスと環境によって変動します。",
    "結果は方向性・教育的なものです。",
  ],
  references: [
    "Stroop, J. R. (1935). Studies of interference in serial verbal reactions.",
    "Robertson, I. H., et al. (1997). Oops! Performance correlates of everyday attentional failures in traumatic brain injured and normal subjects.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const CHRONOTYPE_INFO_JA: AssessmentInfo = {
  key: "chronotype",
  name: "クロノタイプ（体内時計）",
  subtitle: "朝型 · 中間型 · 夜型",
  framework: "朝型・夜型研究に基づく概日リズム選好の連続体（MEQ様式の項目）",
  items: "12の自己報告項目、5段階評価。スコアが高いほど朝型の選好が強いことを示します。",
  scoring: "夜型項目は逆転採点し、合計12-60点。朝型は48点以上、中間型は34-47点、夜型は34点未満。楽しい自己理解のスナップショットであり、臨床的な睡眠診断ではありません。",
  validity: "朝型・夜型質問紙（MEQなど）に着想を得ています。項目はMindQuestの独自翻案で、結果は現在の睡眠習慣と選好を反映し、生活リズムやライフステージによって変化します。",
  limitations: [
    "自己報告の睡眠選好は客観的に測定されたクロノタイプと異なる場合があります。",
    "勤務時間、睡眠環境、ライフステージが結果を変えます。",
    "臨床的な睡眠・時間生物学評価ではありません。",
  ],
  references: [
    "Horne, J. A., & Östberg, O. (1976). A self-assessment questionnaire to determine morningness-eveningness in human circadian rhythms.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const BRAIN_DOMINANCE_INFO_JA: AssessmentInfo = {
  key: "brain-dominance",
  name: "右脳・左脳スタイル",
  subtitle: "左脳 · 右脳 · バランス",
  framework: "日常の思考スタイルに応用した、人気のある左右半球選好モデル",
  items: "12の自己報告項目、5段階評価。半分は左脳的選好、半分は右脳的選好を表します。",
  scoring: "右脳的スタイルの平均を0-100点に換算し、左脳スコア＝100－右脳スコア。右脳68以上で右脳型、左脳52以下で左脳型、それ以外はバランス型です。",
  validity: "人気のある半球選好クイズに着想を得た遊び心のある自己記述ツールです。脳機能は両半球に分散しているため、神経科学の主張ではなく会話のきっかけとして扱ってください。",
  limitations: [
    "半球優位は人気のある単純化であり、検証された神経科学のタイプではありません。",
    "自己報告の選好は状況によって変化します。",
    "娯楽と振り返り専用であり、診断ではありません。",
  ],
  references: [
    "Nielsen, J. A., et al. (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity magnetic resonance imaging.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const LEARNING_STYLE_INFO_JA: AssessmentInfo = {
  key: "learning-style",
  name: "感覚学習スタイル",
  subtitle: "視覚 · 聴覚 · 身体感覚",
  framework: "VAK感覚選好モデル（視覚、聴覚、身体感覚）",
  items: "各感覚チャネル4項目の計12項目、5段階評価。",
  scoring: "各チャネルの平均を0-100点に換算し、最も高いチャネルが主なスタイル。上位2つが近い場合は混合型になります。",
  validity: "人気のあるVAK学習スタイルモデルに基づきます。どの感覚形式が自然に感じるかを示すもので、能力の高低ではありません。学習スタイルマッチングの研究証拠は一貫していないため、学びの道具箱を広げるために使い、制限には使わないでください。",
  limitations: [
    "学習スタイルは研究支援が一様でない選好モデルです。",
    "チャネル選好は課題や内容によって変わります。",
    "認知能力や診断の測定ではありません。",
  ],
  references: [
    "Fleming, N. D., & Mills, C. (1992). Not another inventory, rather a catalyst for reflection.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const CHARACTER_STRENGTHS_INFO_JA: AssessmentInfo = {
  key: "character-strengths",
  name: "品格の強み",
  subtitle: "VIA発想の24の強み",
  framework: "VIA品格強み分類：知恵・勇気・人間性・正義・節制・超越の6美徳に基づく24の強み",
  items: "オリジナルの自己報告50項目：24の強みそれぞれ2項目に加え、注意チェック2項目を含む5段階評価。",
  scoring: "各強みは2項目の平均を0-100に換算。レポートでは上位の強みと、練習対象となる下位の成長項目を提示します。",
  validity: "VIA分類とポジティブ心理学の品格強み研究に着想を得ています。項目はMindQuestのオリジナル改変であり、商用VIA検査ではありません。結果は現在の自己認識を反映し、振り返りと目標設定に適しています。",
  limitations: [
    "自己報告は社会的望ましさと自己認識の影響を受けます。",
    "2項目の短縮版は簡易スクリーニングであり、完全版VIAではありません。",
    "強みは伸ばすことができ、結果は固定された特性ではありません。",
  ],
  references: [
    "Peterson, C., & Seligman, M. E. P. (2004). Character Strengths and Virtues: A Handbook and Classification.",
    "Niemiec, R. M. (2018). Character Strengths Interventions: A Field Guide for Practitioners.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const N_BACK_INFO_JA: AssessmentInfo = {
  key: "n-back",
  name: "作業記憶 N-Back",
  subtitle: "2-Back 客観タスク",
  framework: "N-back 作業記憶更新パラダイム（Kirchner, 1958；Jaeggi et al., 2008）",
  items: "練習3試行＋本番24試行：文字を1つずつ表示し、2つ前の文字と同じか判断します。",
  scoring: "正答率、シグナル検出 d-prime、平均反応時間を組み合わせてスコアを算出します。",
  validity: "N-back は作業記憶と実行更新の分野で広く使われる実験パラダイムです。これは簡易スクリーニング版であり、臨床認知評価ではありません。",
  limitations: [
    "試行数が少なく信頼性に限界があります。",
    "注意力、疲労、戦略が成績に影響します。",
    "単独では臨床や正式な採用判断に使用できません。",
  ],
  references: [
    "Kirchner, W. K. (1958). Age differences in short-term retention of rapidly changing information.",
    "Jaeggi, S. M., et al. (2008). Improving fluid intelligence with training on working memory.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const PROCESSING_SPEED_INFO_JA: AssessmentInfo = {
  key: "processing-speed",
  name: "処理速度と一貫性",
  subtitle: "知覚速度 路 反応安定性",
  framework: "知覚速度と反応一貫性のパラダイム（数字・記号の消去課題、反応時間変動性）",
  items: "練習3試行＋本番24試行：最初に目標の記号を表示し、次に6つの記号を表示します。目標が含まれるかをできるだけ速く判断し、毎試行の反応時間を記録します。",
  scoring: "正答率（50%）、平均反応時間に基づく速度スコア（30%）、試行内の反応時間変動に基づく一貫性スコア（20%）を組み合わせます。",
  validity: "処理速度と個人内の反応時間変動性は、確立された認知パフォーマンスの構成概念です。これは簡易スクリーニング版であり、疲労・注意力・方略・端末の影響を受けます。",
  limitations: [
    "試行数が少なく信頼性に限界があります。",
    "端末、ネットワーク、練習効果が反応時間に影響します。",
    "単独では臨床や正式な採用判断に使用できません。",
  ],
  references: [
    "Jensen, A. R. (2006). Clocking the Mind: Mental Chronometry and Individual Differences.",
    "MacDonald, S. W. S., Nyberg, L., & Bäckman, L. (2006). Intra-individual variability in behavior: Links to brain structure, cognition, and aging.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const TASK_SWITCHING_INFO_JA: AssessmentInfo = {
  key: "task-switching",
  name: "タスク切替",
  subtitle: "認知的柔軟性 路 切替コスト",
  framework: "キュー付きタスク切替パラダイム（Monsell, 2003；Rogers & Monsell, 1995）。2つの判断ルール間の切替コストを測定します。",
  items: "練習3試行＋本番40試行：色分けされた「偶数・奇数」と「5より小さい・以上」のルールを交互に切り替えて1桁の数字を判断し、毎試行の反応時間を記録します。",
  scoring: "正答率（60%）、平均反応時間に基づく速度スコア（20%）、切替コストに基づく効率スコア（20%）を組み合わせます。切替コストが低いほど柔軟にルールを切り替えられます。",
  validity: "タスク切替は認知的柔軟性と実行制御の中核的な指標です。この簡易版はルール切替の効率を推定します。練習、疲労、方略が結果に影響します。",
  limitations: [
    "短い課題では切替コストの推定値にノイズがあります。",
    "注意力、読解速度、方略が成績に影響します。",
    "単独では臨床や正式な採用判断に使用できません。",
  ],
  references: [
    "Rogers, R. D., & Monsell, S. (1995). Costs of a predictible switch between simple cognitive tasks.",
    "Monsell, S. (2003). Task switching.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const JUNGIAN_INFO_JA: AssessmentInfo = {
  key: "jungian",
  name: "ユング認知機能テスト",
  subtitle: "8つの認知機能 路 主機能と盲点",
  framework: "ユング心理学の8つの認知機能（Ni、Ne、Si、Se、Ti、Te、Fi、Fe）と、内向/外向・知覚/判断の態度軸",
  items: "オリジナル自記式40問、各機能5問、5段階同意尺度。",
  scoring: "各機能は項目平均を0-100に換算。主機能・補助機能・盲点は8つの得点順位から判定し、態度スコアは内向/外向・知覚/判断のグループ平均から算出します。",
  validity: "ユングの『心理類型』と現代の認知機能モデル（Beebeのモデルを含む）に着想を得たオリジナル自記式の適応です。現在の好みや習慣を表すもので、臨床分類や認定されたタイプ尺度ではありません。",
  limitations: [
    "自記式の回答は、現在の気分や状況、自己概念の影響を受けます。",
    "項目はオリジナルの適応であり、検証済みの商業尺度ではありません。",
    "認知機能のラベルは地図であり、固定されたアイデンティティではありません。",
  ],
  references: [
    "Jung, C. G. (1921). Psychological Types.",
    "Beebe, J. (2006). Evolving the eight-function model.",
  ],
  disclaimer: DISCLAIMER_JA,
};

export const assessmentInfoJa: Record<string, AssessmentInfo> = {
  "big-five": BIG_FIVE_INFO_JA,
  "multiple-intelligence": MI_INFO_JA,
  cognitive: COGNITIVE_INFO_JA,
  values: VALUES_INFO_JA,
  eq: EQ_INFO_JA,
  capability: CAPABILITY_INFO_JA,
  mbti: MBTI_INFO_JA,
  resilience: RESILIENCE_INFO_JA,
  lifestyle: LIFESTYLE_INFO_JA,
  financial: FINANCIAL_INFO_JA,
  decision: DECISION_INFO_JA,
  "critical-thinking": CRITICAL_THINKING_INFO_JA,
  disc: DISC_INFO_JA,
  sjt: SJT_INFO_JA,
  wellbeing: WELLBEING_INFO_JA,
  interpersonal: INTERPERSONAL_INFO_JA,
  risk: RISK_INFO_JA,
  "cognitive-lab": COGNITIVE_LAB_INFO_JA,
  chronotype: CHRONOTYPE_INFO_JA,
  "brain-dominance": BRAIN_DOMINANCE_INFO_JA,
  "learning-style": LEARNING_STYLE_INFO_JA,
  "character-strengths": CHARACTER_STRENGTHS_INFO_JA,
  "n-back": N_BACK_INFO_JA,
  "processing-speed": PROCESSING_SPEED_INFO_JA,
  "task-switching": TASK_SWITCHING_INFO_JA,
  "jungian": JUNGIAN_INFO_JA,
};
