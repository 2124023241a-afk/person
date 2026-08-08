export interface ShareCopyText {
  headline: string;
  detail: string;
  inviteIntro: string;
  hashtags: string;
}

export function buildShareCopy(text: ShareCopyText, inviteUrl: string): string {
  const intro = text.inviteIntro.trim();
  const inviteLine = intro ? `${intro} ${inviteUrl}` : inviteUrl;
  return [
    text.headline.trim(),
    text.detail.trim(),
    inviteLine,
    text.hashtags.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");
}
