const HealthInformationDisclaimer = ({ className = "" }: { className?: string }) => (
  <section
    aria-label="Health information disclaimer"
    className={`my-8 rounded-xl border border-border bg-muted/30 p-5 text-sm leading-relaxed text-foreground/90 ${className}`}
  >
    <h2 className="mb-2 text-base font-semibold text-foreground">Health Information Disclaimer</h2>
    <p className="mb-2">
      The information provided by Living With Arthritis is intended to educate and support readers. Health guidance
      changes over time, so please check when each article was published or last reviewed.
    </p>
    <p className="mb-2">
      Our content is not a substitute for professional medical advice. Always consult your GP or another qualified
      healthcare professional regarding your individual health concerns.
    </p>
    <p>In an emergency, call 999. For urgent medical advice, contact NHS 111, or your GP or GP out-of-hours service in Northern Ireland.</p>
  </section>
);

export default HealthInformationDisclaimer;
