import { Link } from "react-router-dom";
import { Card, Typography } from "antd";
import PageIntro from "@/components/PageIntro";
import { portrait } from "@/data/SiteData";

const { Title, Paragraph, Text } = Typography;

const themes = [
  {
    title: "Curiosity",
    copy: "A refusal to stop asking — especially when the easy answer feels too neat.",
  },
  {
    title: "Faith",
    copy: "A continuing inquiry into spirit, responsibility and our relationship with the divine.",
  },
  {
    title: "Learning",
    copy: "The willingness to revise a thought when experience makes a stronger argument.",
  },
  {
    title: "Connection",
    copy: "The people, conversations and moments that turn a public life into a human one.",
  },
  {
    title: "Reinvention",
    copy: "An identity allowed to evolve instead of becoming trapped by its own biography.",
  },
];

const cards = [
  {
    title: "Who Am I?",
    tag: "Identity",
    readTime: "4 min read",
    excerpt: "Unpacking credentials, public roles, and the freedom of unlearning fixed perspectives.",
  },
  {
    title: "How Public Speaking Transformed My Perspective",
    tag: "Discourse",
    readTime: "6 min read",
    excerpt: "From standing behind a microphone to understanding the true weight of spoken resonance.",
  },
  {
    title: "Powerful Lessons From Living in the Spotlight",
    tag: "Reflection",
    readTime: "5 min read",
    excerpt: "Navigating media velocity, public expectations, and retaining quiet inner integrity.",
  },
  {
    title: "About My Curious Life Journey",
    tag: "Biography",
    readTime: "7 min read",
    excerpt: "An evolving chronicle of inquiry, broadcast television, and personal reinvention.",
  },
];

export function AboutPage() {
  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* Editorial Hero Intro */}
      <PageIntro eyebrow="About Faisal" title="Everything You Wanted to Know About Me, But...">
        A biography can tell you what happened. A life is more interested in what changed.
      </PageIntro>

      {/* Main Biography Section */}
      <section className="section-space relative">
        <div className="page-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            
            {/* Left Column: Portrait & Sticky Quote Callout */}
            <div className="lg:col-span-5 lg:sticky lg:top-12">
              <div className="journal-frame p-3 sm:p-4 bg-card rounded-sm shadow-sm">
                <div className="relative overflow-hidden aspect-[4/5] rounded-sm group">
                  <img
                    src={portrait}
                    alt="Portrait of Faisal Qureshi"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 left-4 right-4 text-ivory">
                    <span className="eyebrow text-gold block mb-1">Archive Edition</span>
                    <Text className="font-display text-sm italic text-ivory/90 block">
                      Faisal Qureshi — Broadcaster & Thinker
                    </Text>
                  </div>
                </div>

                {/* Styled Quote Box */}
                <div className="mt-6 border-l-2 border-gold pl-5 py-2 bg-muted/30 rounded-r-sm">
                  <Paragraph className="!mb-0 font-display text-xl sm:text-2xl italic leading-relaxed !text-foreground">
                    “I consider stagnation a personal crime.”
                  </Paragraph>
                </div>
              </div>
            </div>

            {/* Right Column: Bio Narrative & Core Themes */}
            <div className="lg:col-span-7 flex flex-col justify-center" >
              <div className="flex items-center gap-3 mb-3">
                <div className="gold-rule" />
                <Text className="eyebrow !text-gold uppercase">Who Am I?</Text>
              </div>

              <Title level={2} className="display-heading !mt-2 !mb-6 font-display">
                The answer keeps moving.
              </Title>

              {/* Subtitle Accent */}
              <Paragraph className="!mt-2 text-xl sm:text-2xl font-display italic leading-relaxed text-burgundy dark:text-gold/90">
                TV talk show host. Broadcaster. Vlogger. Political & social analyst, who hates analysis.
              </Paragraph>

              <Paragraph className="!mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground font-sans">
                The most honest introduction is not a fixed list of credentials. It is a record of curiosity — a life shaped by television, writing, questions, faith, people and the freedom to change one’s mind.
              </Paragraph>

              {/* Pillars / Themes Accordion List */}
              <div className="mt-12 border-b border-border">
                <div className="pb-4 mb-4 border-b border-border/80 flex items-center justify-between">
                  <Text className="eyebrow !text-muted-foreground">Pillars of Inquiry</Text>
                  <Text className="eyebrow !text-gold">05 Themes</Text>
                </div>

                {themes.map((x, i) => (
                  <div
                    key={x.title}
                    className="group border-t border-border py-6 transition-all duration-300 hover:bg-card/70 px-3 sm:px-4 rounded-sm"
                  >
                    <div className="grid gap-3 sm:grid-cols-[70px_160px_1fr] items-baseline">
                      <Text className="font-display text-sm font-semibold text-gold tracking-widest">
                        0{i + 1}
                      </Text>
                      <Title
                        level={4}
                        className="!mt-0 !mb-0 font-display !text-lg !font-bold group-hover:text-gold transition-colors duration-200"
                      >
                        {x.title}
                      </Title>
                      <Paragraph className="!mb-0 leading-relaxed text-muted-foreground text-sm sm:text-base font-sans">
                        {x.copy}
                      </Paragraph>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Editorial Quote Interlude */}
      <section className="bg-ink text-ivory py-16 sm:py-24 border-y border-gold/30 relative overflow-hidden">
        <div className="page-container text-center max-w-4xl" >
          <div className="gold-rule mx-auto mb-6" />
          <Paragraph className="!mb-0 font-display text-2xl sm:text-3xl md:text-4xl italic leading-snug !text-ivory">
            “The mind is not a vessel to be filled, but a fire to be kindled.”
          </Paragraph>
          <Text className="eyebrow !text-gold block mt-6 tracking-widest">
            — Reflections from the Broadcaster's Desk
          </Text>
        </div>
      </section>

      {/* Notes / Archive Grid Section */}
      <section className="section-space bg-secondary/40">
        <div className="page-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12" >
            <div>
              <Text className="eyebrow !text-gold block mb-2">Notes From the Journey</Text>
              <Title level={2} className="display-heading !mt-0 !mb-0 font-display max-w-2xl">
                An archive of becoming, not a timeline of claims.
              </Title>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground hover:text-gold transition-colors group"
            >
              Explore Full Archive
              <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
            {cards.map((card, i) => (
              <Card
                key={card.title}
                className="editorial-card group h-full transition-all duration-300"
              >
                <div className="p-4 sm:p-6 flex flex-col justify-between h-full">
                  <div>
                    {/* Card Header Tag & Reading Time */}
                    <div className="flex items-center justify-between border-b border-border/80 pb-3 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xs font-bold text-gold">0{i + 1}</span>
                        <span className="text-muted-foreground/40">•</span>
                        <Text className="eyebrow !text-muted-foreground text-xs! sm:text-sm!">{card.tag}</Text>
                      </div>
                      <Text className="text-xs text-muted-foreground font-sans">{card.readTime}</Text>
                    </div>

                    <Title
                      level={3}
                      className="!mt-0 !mb-3 font-display !text-2xl group-hover:text-gold transition-colors duration-200"
                    >
                      {card.title}
                    </Title>

                    <Paragraph className="!mb-6 text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {card.excerpt}
                    </Paragraph>
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                    <Link
                      to="/articles"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-gold transition-colors"
                    >
                      Read Chapter
                      <i className="fa-solid fa-arrow-up-right-from-square text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;