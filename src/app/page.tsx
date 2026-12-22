import { getOutputs } from "@/lib/outputs";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Career from "@/components/Career";
import Tech from "@/components/Tech";
import Outputs from "@/components/Outputs";
import Story from "@/components/Story";
import Books from "@/components/Books";
import Hobbies from "@/components/Hobbies";
import Links from "@/components/Links";
import Effects from "@/components/Effects";

/** Each section sits on the colour of the one before it, so the rounded tops show. */
function Panel({ under, children }: { under: string; children: React.ReactNode }) {
  return <div style={{ background: under }}>{children}</div>;
}

export default async function Page() {
  const outputs = await getOutputs();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Panel under="#2A4BFF">
          <Career />
        </Panel>
        <Panel under="#FFFFFF">
          <Tech />
        </Panel>
        <Panel under="#0B1240">
          <Outputs items={outputs} />
        </Panel>
        <Panel under="#DFE5FF">
          <Story />
        </Panel>
        <Panel under="#0B1240">
          <Books />
        </Panel>
        <Panel under="#FFFFFF">
          <Hobbies />
        </Panel>
        <Panel under="#C2CDFF">
          <Links />
        </Panel>
      </main>
      <Effects />
    </>
  );
}
