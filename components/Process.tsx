import ProcessTrack from "./ProcessTrack";
import SectionHead from "./SectionHead";
import Ownership from "./Ownership";
import type { Dictionary } from "@/content";

export default function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section id="proceso" className="border-y-3 border-fg bg-surface py-section" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHead section="proceso" label={t.label} title={t.title} titleId="process-title">
          <p>{t.intro}</p>
        </SectionHead>

        <ProcessTrack steps={t.steps} />
        <Ownership title={t.ownershipTitle} items={t.ownership} />
      </div>
    </section>
  );
}
