const HealthInformationDisclaimer = ({ className = "" }: { className?: string }) => (
  <section
    aria-label="Health information disclaimer"
    className={`my-8 rounded-xl border border-border bg-muted/30 p-5 text-sm leading-relaxed text-foreground/90 ${className}`}
  >
    <h2 className="mb-2 text-base font-semibold text-foreground">Disclaimer</h2>
    <p className="mb-2">
      As a service to our readers, Living With Arthritis provides free health information. Please note the date of last
      review on all articles.
    </p>
    <p className="mb-2">
      No content on this site, regardless of date, should ever be used as a substitute for direct medical advice from
      your doctor or other qualified clinician.
    </p>
    <p>In an emergency, call 999. For urgent medical advice, contact NHS 111, or your GP or GP out-of-hours service in Northern Ireland.</p>
  </section>
);

export default HealthInformationDisclaimer;
