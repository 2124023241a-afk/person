export interface RolePathStageJa {
  monthJa: string;
  titleJa: string;
  focusJa: string;
  actionsJa: string[];
}

export const ROLE_PATHS_JA: Record<string, RolePathStageJa[]> = {
  "product-manager": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "ユーザーニーズを実行可能な製品プランに変える。", actionsJa: ["プロダクトマネジメント基礎コースを完了する", "よく使う製品を分解し、優先順位バックログを書く"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際のプロジェクトでクロスチームのデリバリーを練習する。", actionsJa: ["小さな製品実験に参加または開始する", "開発・デザインと毎週要件の同期を行う"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "自分自身の製品メソッドを確立する。", actionsJa: ["インサイトからローンチまでの完全なケースを1件まとめる", "数値を振り返りプロジェクトの振り返りを書く"] },
  ],
  "data-analyst": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "データの問いを実行可能なクエリに分解する。", actionsJa: ["SQLと可視化コースを完了する", "公開データ3セットで基礎分析を行う"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際のビジネスデータで練習する。", actionsJa: ["実際の意思決定のためのダッシュボードを作る", "指標でビジネス質問に答える練習をする"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "見せられる分析ポートフォリオを作る。", actionsJa: ["完全な分析ケースを2〜3件公開する", "統計と実験デザインの基礎を学ぶ"] },
  ],
  "software-engineer": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "プログラミングとデバッグの基礎スキルを身につける。", actionsJa: ["コンピュータサイエンス入門を完了する", "1つの言語で小さな演習を20個行う"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際のプロジェクトに参加し、仕事の分解を学ぶ。", actionsJa: ["オープンソースプロジェクトに修正を1つ送る", "テスト駆動開発を練習する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "検証できる技術的な成果を持つ。", actionsJa: ["エンドツーエンドのプロジェクトを1つ完成させる", "技術ブログまたはポートフォリオを公開する"] },
  ],
  "sales-account-manager": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "顧客視点とコミュニケーション習慣を築く。", actionsJa: ["交渉と影響力コースを完了する", "実際の会話を5回記録して振り返る"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際の場面で成果を生む。", actionsJa: ["ディスカバリー会話を20回実施する", "構造化された提案を練習する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "結果で営業力を証明する。", actionsJa: ["顧客ケースと成果データをまとめる", "自分自身のフォローアップシステムを作る"] },
  ],
  "teacher-trainer": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "明確に説明することを学ぶ。", actionsJa: ["教育とプレゼンテーションコースを完了する", "学んだ内容を1人に説明する"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際の授業からフィードバックを得る。", actionsJa: ["短い講座を教える", "毎週学習者フィードバックを集める"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "自分自身の教材を作る。", actionsJa: ["完全なコースの概要とノートを作る", "学習者の成長事例を記録する"] },
  ],
  "people-manager": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "マネジメントと協働の基本動作を学ぶ。", actionsJa: ["新任マネージャーコースを完了する", "チームとの1on1のリズムを作る"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "プロジェクトで調整とフィードバックを練習する。", actionsJa: ["小さなクロスファンクショナルプロジェクトを担当する", "構造化フィードバックを練習する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "チームの成果でマネジメント力を検証する。", actionsJa: ["コラボレーションケースを1件振り返る", "自分自身のマネジメントチェックリストを作る"] },
  ],
  "ux-designer": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "ユーザー中心のデザインプロセスを築く。", actionsJa: ["UXデザインコースを完了する", "実際のフローを1つ再設計する"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際のプロジェクトでデザインを反復する。", actionsJa: ["ユーザーインタビューを1回実施する", "フィードバックからデザインを修正する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "見せられるデザインポートフォリオを持つ。", actionsJa: ["完全なケースを2〜3件提示する", "モーションとデザインシステムの基礎を学ぶ"] },
  ],
  "operations-coordinator": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "プロセスをエンドツーエンドで整理する。", actionsJa: ["オペレーションとプロセス改善コースを完了する", "担当プロセスの全体マップを描く"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "プロセスを安定させ測定可能にする。", actionsJa: ["反復プロセスを1つ改善する", "主要チェックポイントに指標を追加する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "データで改善を証明する。", actionsJa: ["プロセス改善レビューを書く", "再利用可能なオペレーションプレイブックを作る"] },
  ],
  "consultant-coach": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "質問と傾聴を学ぶ。", actionsJa: ["コーチングコミュニケーションコースを完了する", "毎週ディープリスニングを1回行う"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際の会話で練習する。", actionsJa: ["1人の同僚を意思決定までコーチングする", "構造化された問題解決を練習する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "ケースと再現可能なアプローチを作る。", actionsJa: ["コーチングケースを3件記録する", "自分自身の質問フレームワークを作る"] },
  ],
  "researcher-scientist": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "研究メソッドの基礎を身につける。", actionsJa: ["研究メソッドコースを完了する", "小さな公表研究を再現する"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "実際の問いを厳密に分析する。", actionsJa: ["毎週研究メモを書く", "仮説検定の設計を練習する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "共有できる研究成果を作る。", actionsJa: ["研究ブリーフを書く", "専門外の人に結果を説明する"] },
  ],
  "creative-writer": [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "一貫した執筆習慣を築く。", actionsJa: ["クリエイティブライティングコースを完了する", "毎週短い作品を公開する"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "フィードバックで表現を磨く。", actionsJa: ["読書と推敲の仕組みを作る", "ピアレビューに1回参加する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "ポートフォリオと個人的スタイルを作る。", actionsJa: ["代表作品を12作品選ぶ", "完全なナラティブ作品に挑戦する"] },
  ],
  entrepreneur: [
    { monthJa: "1ヶ月目", titleJa: "基礎", focusJa: "アイデアを検証可能な仮説に変える。", actionsJa: ["リーンスタートアップコースを完了する", "30回のインタビューで1つのアイデアを検証する"] },
    { monthJa: "2〜3ヶ月目", titleJa: "実践", focusJa: "最小版で素早く検証する。", actionsJa: ["30日以内に最小版を公開する", "ユーザーフィードバックを記録して反復する"] },
    { monthJa: "4〜6ヶ月目", titleJa: "成果", focusJa: "再現可能な成長経路を作る。", actionsJa: ["検証データと結論をまとめる", "ゼロからワンまでのプロセスを1件振り返る"] },
  ],
};
