import type { Demo } from "@/data/demos";
import DemoChrome from "./DemoChrome";
import EmbedOptionsDemo from "./EmbedOptionsDemo";

export default function DemoSite({ demo }: { demo: Demo }) {
  return (
    <div className="demo-root" data-demo={demo.slug}>
      {demo.variant === "embed-options" ? (
        <EmbedOptionsDemo demo={demo} />
      ) : (
        <>
          <DemoChrome businessKind={demo.businessKind} />
          <iframe className="demo-embed" src={demo.src} title={`${demo.businessName}, demo navegable`} />
        </>
      )}
    </div>
  );
}
