export interface ProactiveCoachInput {
  completion: number;
  nextAssessment: { labelEn: string; labelZh: string } | null;
  streak: number;
  activeGoals: string[];
  inProgressCourse: { courseId: string; titleEn: string; titleZh: string } | null;
  reviewDue: boolean;
  lastReviewDays: number | null;
  signatureStrength: { labelEn: string; labelZh: string; labelJa: string } | null;
  weeklyReportReady?: boolean;
}

export interface ProactiveInsight {
  key: string;
  priority: number;
  href: string;
  title: { en: string; zh: string; ja: string };
  body: { en: string; zh: string; ja: string };
}

function insight(
  key: string,
  priority: number,
  href: string,
  title: { en: string; zh: string; ja: string },
  body: { en: string; zh: string; ja: string }
): ProactiveInsight {
  return { key, priority, href, title, body };
}

export function buildProactiveInsights(input: ProactiveCoachInput): ProactiveInsight[] {
  const out: ProactiveInsight[] = [];

  if (input.nextAssessment) {
    out.push(insight(
      "next-assessment",
      1,
      "/assessments",
      {
        en: "Complete " + input.nextAssessment.labelEn,
        zh: "完成「" + input.nextAssessment.labelZh + "」",
        ja: "「" + input.nextAssessment.labelEn + "」を完了する",
      },
      {
        en: `You have ${input.completion}/6 core assessments. This is the next one that unlocks your integrated report.`,
        zh: `已完成 ${input.completion}/6 项核心测评。完成这一项即可解锁综合报告。`,
        ja: `コア評価は ${input.completion}/6 です。次に統合レポートを解放します。`,
      }
    ));
  }

  if (input.weeklyReportReady && out.length < 3) {
    out.push(insight(
      "weekly-report",
      2,
      "/growth",
      {
        en: "Read your coach weekly report",
        zh: "查看教练周报",
        ja: "コーチ週次レポートを確認",
      },
      {
        en: "Your latest week is summarized with focus, blockers, and next steps.",
        zh: "最近一周已汇总成焦点、卡点与下一步。",
        ja: "直近1週間がフォーカス・ブロッカー・次の一歩としてまとめられています。",
      }
    ));
  }

  if (input.signatureStrength && out.length < 3) {
    out.push(insight(
      "use-strength",
      2,
      "/report/character-strengths/latest",
      {
        en: "Use " + input.signatureStrength.labelEn,
        zh: "运用「" + input.signatureStrength.labelZh + "」",
        ja: "「" + input.signatureStrength.labelJa + "」を活かす",
      },
      {
        en: "Apply this signature strength to one real task today, then note what changed.",
        zh: "今天在一件真实任务中运用这项核心优势，然后写下发生了什么变化。",
        ja: "今日の実タスクでこの強みを活かし、変化を書き留めましょう。",
      }
    ));
  }

  if (input.reviewDue) {
    out.push(insight(
      "weekly-review",
      2,
      "/growth",
      {
        en: "Your weekly review is due",
        zh: "该做本周复盘了",
        ja: "週間レビューの時期です",
      },
      {
        en: input.lastReviewDays == null
          ? "Write the first review and turn last week into a clear next focus."
          : `Your last review was ${input.lastReviewDays} day(s) ago. A short review keeps your plan honest.`,
        zh: input.lastReviewDays == null
          ? "写下第一次复盘，把过去一周变成清晰的下一步重点。"
          : `上次复盘是 ${input.lastReviewDays} 天前，花两分钟让计划回到正轨。`,
        ja: input.lastReviewDays == null
          ? "最初のレビューを書いて、先週を明確な次の焦点に変えましょう。"
          : `前回のレビューから ${input.lastReviewDays} 日です。短い振り返りで計画を整えましょう。`,
      }
    ));
  }

  if (input.activeGoals.length === 0) {
    out.push(insight(
      "set-goal",
      3,
      "/growth",
      {
        en: "Set one small goal",
        zh: "设定一个本周小目标",
        ja: "小さな目標を1つ設定する",
      },
      {
        en: "A goal you can finish in 7 days turns your report into action.",
        zh: "一个 7 天内能完成的目标，能把报告变成行动。",
        ja: "7日で完了できる目標が、レポートを行動に変えます。",
      }
    ));
  }

  if (input.inProgressCourse) {
    out.push(insight(
      "continue-course",
      3,
      `/growth/courses/${input.inProgressCourse.courseId}`,
      {
        en: "Continue " + input.inProgressCourse.titleEn,
        zh: "继续课程「" + input.inProgressCourse.titleZh + "」",
        ja: "「" + input.inProgressCourse.titleEn + "」を続ける",
      },
      {
        en: "Open the next lesson and keep your learning streak moving.",
        zh: "打开下一课，保持学习节奏。",
        ja: "次のレッスンを開いて学習リズムを保ちましょう。",
      }
    ));
  }

  if (out.length < 3) {
    out.push(insight(
      "keep-streak",
      4,
      "/growth",
      {
        en: `Keep your ${input.streak}-day streak alive`,
        zh: `保持 ${input.streak} 天连续记录`,
        ja: `連続${input.streak}日を維持する`,
      },
      {
        en: "One growth action today is enough. Small beats skipped.",
        zh: "今天完成一个成长动作就够了，小行动胜过不行动。",
        ja: "今日の小さなアクション1つで十分です。",
      }
    ));
  }

  return out.slice(0, 3);
}
