import ProcessTrack from "./ProcessTrack";
import SectionHead from "./SectionHead";
import Ownership from "./Ownership";
import type { Dictionary } from "@/content";

export default function Process({ t, number }: { t: Dictionary["process"]; number: string }) {
  return (
    <section id="proceso" className="py-section" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHead number={number} label={t.label} title={t.title} titleId="process-title">
          <p>{t.intro}</p>
        </SectionHead>

        <ProcessTrack steps={t.steps} />
        <Ownership title={t.ownershipTitle} items={t.ownership} />
      </div>
    </section>
  );
}
