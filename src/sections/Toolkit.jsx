import SectionHead from "../components/SectionHead";
import { Brackets, Card, Reveal } from "../components/fx";

const groups = [
  {
    code: "DAT",
    title: "Data & reporting",
    note: "Cleaning and querying source data, then turning it into dashboards and write-ups a manager can act on.",
    items: ["SQL: MySQL, PostgreSQL", "Python, Pandas, Jupyter", "Power BI", "Tableau", "Excel", "PowerPoint"],
  },
  {
    code: "AUT",
    title: "Automation",
    note: "Replacing repeated manual steps with n8n workflows, with checks between the AI steps and anything that gets saved or sent.",
    items: ["n8n", "OpenAI and Gemini APIs", "Telegram Bot API", "Webhooks, REST APIs", "Google Sheets", "Retool"],
  },
  {
    code: "SWE",
    title: "Software",
    note: "Web apps and internal tools, from the database through to the front end.",
    items: ["React, TypeScript", "Node.js, Express", "Laravel, PHP", "MongoDB", "Git, GitHub Actions"],
  },
  {
    code: "ETC",
    title: "Also",
    note: "From coursework and the thesis, and still useful.",
    items: ["Test planning and UAT", "Requirement gathering", "Cisco networking", "PyTorch Geometric, scikit-learn"],
  },
];

export default function Toolkit() {
  return (
    <section id="skills" className="page py-24">
      <SectionHead index="04" label="Toolkit" title="What I work with." />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <Reveal key={g.title} delay={i * 80}>
            <Card className="group h-full border border-rule bg-panel/50 p-6">
              <Brackets />
              <p className="label">
                <span className="text-accent">{g.code}</span> / 0{i + 1}
              </p>
              <h3 className="mt-4 font-display text-xl">{g.title}</h3>
              <p className="mt-2 text-sm text-muted">{g.note}</p>
              <ul className="mt-6">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-t border-rule py-2 text-[0.95rem] transition-[color,padding] hover:pl-1 hover:text-accent"
                  >
                    <span className="h-1 w-1 bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
