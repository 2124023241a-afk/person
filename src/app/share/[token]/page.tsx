import { db } from "@/lib/db";
import { computeJobFit } from "@/lib/job-fit";
import { buildIntegratedInput } from "@/lib/report-input";
import { isShareExpired } from "@/lib/share";
import ShareProfileView from "./share-view";

function InvalidShare() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center text-white px-6">
      <div className="text-center">
        <h1 className="text-xl font-semibold mb-2">Link unavailable / 链接不可用</h1>
        <p className="text-sm text-slate-400">This share link does not exist or has expired. 此分享链接不存在或已过期。</p>
      </div>
    </div>
  );
}

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const share = db.shareProfiles.findByToken(token);
  const valid = share && !isShareExpired(share);
  if (!valid || !share) return <InvalidShare />;
  const user = db.users.findById(share.userId);
  if (!user) return <InvalidShare />;

  const report = computeJobFit(buildIntegratedInput(user.id));
  return <ShareProfileView name={user.name} sharedAt={share.createdAt} report={report} />;
}
