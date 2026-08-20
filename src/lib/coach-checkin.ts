export interface CoachCheckinInput {
  completion: number;
  nextAssessmentLabel: string | null;
  streak: number;
  activeGoalCount: number;
  inProgressCourseTitle: string | null;
  reviewDue: boolean;
  weeklyReportReady: boolean;
}

export interface CoachCheckin {
  key: string;
  due: boolean;
  href: string;
  title: { en: string; zh: string; ja: string };
  body: { en: string; zh: string; ja: string };
}

export function buildCoachCheckin(input: CoachCheckinInput): CoachCheckin {
  if (input.nextAssessmentLabel) {
    return {
      key: "next-assessment",
      due: true,
      href: "/assessments",
      title: { en: `Complete ${input.nextAssessmentLabel}`, zh: `完成${input.nextAssessmentLabel}`, ja: `${input.nextAssessmentLabel}を完了する` },
      body: {
        en: `You have ${input.completion}/6 core assessments. This one unlocks your integrated report.`,
        zh: `你已完成 ${input.completion}/6 项核心测评。完成这一项即可解锁综合报告。`,
        ja: `主要テストは${input.completion}/6です。これを完了すると統合レポートが解放されます。`,
      },
    };
  }
  if (input.reviewDue) {
    return {
      key: "weekly-review",
      due: true,
      href: "/growth",
      title: { en: "Weekly review is due", zh: "该做周复盘了", ja: "週間レビューの時期です" },
      body: {
        en: "Three minutes turns this week into next week's focus.",
        zh: "用三分钟把本周变成下周的焦点。",
        ja: "3分で今週を来週のフォーカスに変えましょう。",
      },
    };
  }
  if (input.activeGoalCount === 0) {
    return {
      key: "set-goal",
      due: true,
      href: "/growth",
      title: { en: "Set one small goal", zh: "设定一个小目标", ja: "小さな目標を1つ設定" },
      body: {
        en: "A goal you can finish in 7 days turns insight into action.",
        zh: "一个 7 天内能完成的目标，能把洞察变成行动。",
        ja: "7日で完了できる目標が洞察を行動に変えます。",
      },
    };
  }
  if (input.inProgressCourseTitle) {
    return {
      key: "continue-course",
      due: true,
      href: "/growth/courses",
      title: { en: `Continue ${input.inProgressCourseTitle}`, zh: `继续课程「${input.inProgressCourseTitle}」`, ja: `「${input.inProgressCourseTitle}」を続ける` },
      body: {
        en: "Finish one small section today and keep the learning loop moving.",
        zh: "今天完成一小节，让学习闭环继续转动。",
        ja: "今日は1つの小さなセクションを終え、学習ループを続けましょう。",
      },
    };
  }
  if (input.weeklyReportReady) {
    return {
      key: "weekly-report",
      due: true,
      href: "/growth",
      title: { en: "Read your coach weekly report", zh: "查看教练周报", ja: "コーチ週次レポートを確認" },
      body: {
        en: "Your latest week is summarized with focus, blockers, and next steps.",
        zh: "最近一周已汇总成焦点、卡点与下一步。",
        ja: "直近1週間がフォーカス・ブロッカー・次の一歩としてまとめられています。",
      },
    };
  }
  return {
    key: "keep-streak",
    due: true,
    href: "/growth",
    title: { en: `Keep your ${input.streak}-day streak`, zh: `保持 ${input.streak} 天连续记录`, ja: `連続${input.streak}日を維持` },
    body: {
      en: "One growth action today is enough. Small beats skipped.",
      zh: "今天完成一个成长动作就足够了，小行动胜过不行动。",
      ja: "今日は小さな成長アクション1つで十分です。",
    },
  };
}
