import { Link } from 'react-router-dom';
import { CHARITY } from '@/config/charity';
import { FEEDBACK_LABEL, FEEDBACK_POLICY_PATH, FEEDBACK_TEXT, pageFeedbackEmail } from '@/lib/pageFeedback.mjs';

export default function PageFeedback({ path }: { path: string }) {
  const email = pageFeedbackEmail(path, CHARITY.siteUrl, CHARITY.contactEmail);
  if (!email) return null;

  return (
    <section aria-label={FEEDBACK_LABEL} className="mx-auto w-full max-w-4xl py-6 text-foreground print:hidden">
      <div className="rounded-xl border border-border bg-muted/30 p-5">
        <h2 className="text-lg font-semibold">{FEEDBACK_LABEL}</h2>
        <p className="mt-1 text-sm">{FEEDBACK_TEXT} Please do not include personal or medical details.</p>
        <div className="mt-2 flex flex-wrap gap-x-6">
          <a href={email} className="inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Email feedback about this page</a>
          <Link to={FEEDBACK_POLICY_PATH} className="inline-flex min-h-11 items-center rounded-sm text-sm text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">How we handle corrections</Link>
        </div>
        <p className="text-xs text-muted-foreground">Opens a draft in your email app. You choose whether to send it.</p>
      </div>
    </section>
  );
}
