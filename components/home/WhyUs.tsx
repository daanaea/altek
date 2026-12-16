import { LuCalendarCheck, LuReceiptText, LuShieldCheck, LuUserRound } from "react-icons/lu";
import Container from "@/components/site/Container";
import SectionHeading from "@/components/site/SectionHeading";
import { WHY } from "./home-data";

const ICONS = [LuReceiptText, LuCalendarCheck, LuUserRound, LuShieldCheck];

export default function WhyUs() {
  return (
    <section className="bg-navy-900 py-20 text-white sm:py-28">
      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Why Altek Pro"
          title="The no-surprises way to get things fixed"
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = ICONS[i];
            return (
              <li key={w.title} className="bg-navy-900 p-7 lg:p-8">
                <Icon aria-hidden className="h-8 w-8 text-ember-500" />
                <h3 className="mt-6 text-h3 font-semibold">{w.title}</h3>
                <p className="mt-3 text-body text-navy-200">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
