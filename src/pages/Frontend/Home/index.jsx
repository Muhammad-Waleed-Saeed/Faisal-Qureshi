import { Link } from "react-router-dom";
import { Button, Typography } from "antd";
import ArticleCard from "@/components/ArticleCard";
import MindmapConstellationContent from "@/components/MindMap";
import { articles, curiosity, portrait, threeFaisals } from "@/data/SiteData";

const { Title, Paragraph, Text } = Typography;

const portraitUrl ="https://instagram.flyp8-1.fna.fbcdn.net/v/t51.2885-19/431210506_1769550220117147_2640824732642408446_n.jpg?_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=GArAsxmbREiEZUkGAP53N0caGKYkbkULAAAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=bCUM0gubYSQQ7kNvwEfTUcX&_nc_oc=AdoJet8haxoqO9QppfNkVRksLSDTuQWlJWayTLLAchp_8Unqm6Uelsuyi2Xn-ZUdrgE&_nc_zt=24&_nc_ht=instagram.flyp8-1.fna&_nc_ss=7bbaf&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQW48Jx-5EQ8gBwBHM6SYdIDVVMovIwCQ145xdE3XJPN8w&oe=6B1B37F8";

const reach = [
  { icon: "fa-solid fa-desktop", label: "Broadcasting", value: "TV Host & Personality" },
  { icon: "fa-solid fa-radio", label: "Digital Media", value: "Creator & Vlogger" },
  { icon: "fa-solid fa-book-open", label: "Writing", value: "Articles & Essays" },
  { icon: "fa-solid fa-microphone", label: "Community", value: "Multi-Platform Voice" },
];

const topics = ["Television", "Current Affairs", "Spirituality", "Relationships", "Technology", "Personal Stories"];

export default function HomePage() {
  return (
    <div className="relative w-full overflow-x-hidden bg-background text-foreground pt-16 sm:pt-20">

      {/* ================= HERO SECTION ================= */}
      <section className="relative isolate min-h-screen overflow-hidden bg-ink text-ivory">
        {/* Background image, full-bleed */}
        <div className="absolute inset-0">
          <img
            src={portraitUrl}
            alt="Faisal Qureshi, Pakistani broadcaster and digital creator"
            fetchPriority="high"
            className="h-230 w-full ml-25 object-cover object-[65%_center] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        </div>

        {/* Ambient glow blobs + dotted texture */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-burgundy/20 blur-[100px]" />
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(currentColor_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        {/* Top meta bar */}
        <div
          className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-8 sm:px-12 lg:px-16 xl:px-24"
          
        >
          <div className="flex items-center gap-3 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <Text className="eyebrow !text-gold !tracking-[.25em] text-[10px]! sm:text-sm!">N° 01 — Private Journal</Text>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-burgundy/40 bg-burgundy/10 px-3 py-1 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-burgundy" />
            <Text className="!text-ivory/70 text-[.62rem] uppercase tracking-[.2em]">On Air</Text>
          </div>
        </div>

        {/* Masthead + copy */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1440px] flex-col justify-center px-6 py-16 sm:px-12 lg:px-16 xl:px-24">
          <div className="max-w-4xl" >
            <Title
              level={1}
              className="font-display text-6xl font-normal leading-[0.95] !text-ivory sm:text-8xl lg:text-[7rem]"
            >
              Faisal <Text className="italic !text-gold text-3xl!">Qureshi</Text>
            </Title>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
              <Text className="font-display text-xl italic !text-ivory/80 sm:text-2xl">
                Host. Broadcaster. Storyteller.
              </Text>
              <span className="hidden h-1 w-1 rounded-full bg-ivory/40 sm:block" />
              <Text className="!text-ivory/50 text-sm">Curious about life, driven to understand it.</Text>
            </div>

            <Paragraph className="mt-8 max-w-xl leading-8 !text-ivory/60">
              Stories, conversations and observations from a life spent asking questions — television,
              current affairs, spirituality, relationships and technology, gathered into one evolving
              record.
            </Paragraph>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/about">
                <Button
                  type="primary"
                  size="large"
                  className="!h-auto !border-none !bg-gold !px-7 !py-3 !text-ink hover:!bg-gold/90"
                >
                  Explore My Story <i className="fa-solid fa-arrow-right ml-2" />
                </Button>
              </Link>
              <Link to="/articles">
                <Button
                  ghost
                  size="large"
                  className="!h-auto !border-ivory/25 !px-7 !py-3 !text-ivory hover:!border-gold hover:!text-gold"
                >
                  Read Latest Articles
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating glass stat card */}
        <div
          className="absolute bottom-28 right-6 z-10 hidden w-64 rounded-lg border border-ivory/15 bg-ink/40 p-5 backdrop-blur-md lg:right-16 lg:block xl:right-24"
          
        >
          <div className="flex items-center justify-between">
            <Text className="!text-ivory/50 text-[.6rem] uppercase tracking-[.2em]">On Air Since</Text>
            <i className="fa-solid fa-signal text-gold text-xs" />
          </div>
          <Text className="mt-2 block font-display text-3xl italic !text-ivory">2009</Text>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-ivory/10 pt-4">
            <div>
              <Text className="block font-display text-xl !text-gold">500+</Text>
              <Text className="!text-ivory/50 text-[.62rem] uppercase tracking-[.15em]">Episodes</Text>
            </div>
            <div>
              <Text className="block font-display text-xl !text-gold">5</Text>
              <Text className="!text-ivory/50 text-[.62rem] uppercase tracking-[.15em]">Focus Areas</Text>
            </div>
          </div>
        </div>

        {/* Bottom marquee ticker */}
        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-ivory/15 bg-ink/80 py-4 backdrop-blur-sm">
          <div className="flex w-max animate-marquee">
            {[...topics, ...topics].map((topic, i) => (
              <div key={i} className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8">
                <Text className="text-xs uppercase tracking-[.2em] !text-ivory/60">{topic}</Text>
                <span className="h-1 w-1 rounded-full bg-gold/60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATS / REACH SECTION ================= */}
      <section className="overflow-hidden border-b border-border bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reach.map(({ icon, label, value }, i) => (
              <div
                key={label}
                className="group flex items-center gap-4 sm:gap-5 rounded-xl border border-border/60 bg-card p-5 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <i className={`${icon} text-lg sm:text-xl`} />
                </div>
                <div className="min-w-0">
                  <Text className="block text-[0.65rem] sm:text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted-foreground truncate">
                    {label}
                  </Text>
                  <Text className="mt-0.5 block font-display text-sm sm:text-base font-medium truncate">
                    {value}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT / PERSONAL NOTE SECTION ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24 relative bg-secondary/30">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="grid gap-8 lg:gap-12 rounded-2xl border border-border/80 bg-card p-6 sm:p-10 lg:p-14 shadow-sm lg:grid-cols-12">

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-primary">
                  About Faisal / Personal Note
                </span>
                <Title level={2} className="mt-3 sm:mt-4 font-display text-3xl sm:text-5xl lg:text-6xl font-normal italic leading-tight">
                  A Life in Progress.
                </Title>
              </div>
              <div className="relative mt-6 sm:mt-8 rounded-xl border-l-4 border-primary bg-primary/5 p-5 sm:p-8">
                <i className="fa-solid fa-quote-left absolute right-4 sm:right-6 top-4 sm:top-6 text-3xl sm:text-4xl text-primary/10" />
                <Paragraph className="relative z-10 m-0 font-display text-xl sm:text-3xl font-normal italic leading-relaxed text-foreground">
                  “I consider stagnation a personal crime.”
                </Paragraph>
              </div>
            </div>

            <div className="flex flex-col justify-between border-border lg:col-span-5 lg:border-l lg:pl-12 pt-6 lg:pt-0 border-t lg:border-t-0">
              <div>
                <Paragraph className="text-lg sm:text-xl leading-relaxed font-medium">
                  Welcome to an evolving collection of stories, ideas, experiences and perspectives.
                </Paragraph>
                <Paragraph className="mt-3 sm:mt-4 leading-relaxed text-muted-foreground text-sm sm:text-base">
                  Rather than a fixed biography, this is an identity in motion — shaped by curiosity, faith, learning, connection and reinvention.
                </Paragraph>
                <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
                  {["Curiosity", "Faith", "Learning", "Connection", "Reinvention"].map((x) => (
                    <span
                      key={x}
                      className="rounded-md border border-border bg-background px-2.5 py-1 sm:px-3 sm:py-1.5 text-[0.65rem] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:underline"
                >
                  Read Full Story <i className="fa-solid fa-arrow-right text-xs" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= CURIOSITY INDEX SECTION ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24 bg-ink text-ivory">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="flex flex-col justify-between gap-4 border-b border-ivory/20 pb-8 sm:pb-10 md:flex-row md:items-end" >
            <div>
              <Text className="eyebrow block !text-gold text-xs">An Open Notebook / Index</Text>
              <Title level={2} className="mt-2 sm:mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-normal italic !text-ivory">
                What I’m Curious About
              </Title>
            </div>
            <Paragraph className="max-w-md text-ivory/70! m-0 text-sm sm:text-base">
              Key topics, themes, and intellectual inquiries explored throughout the journal.
            </Paragraph>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ivory/10 border border-ivory/10 rounded-xl overflow-hidden">
            {curiosity.map((item, i) => (
              <Link
                to="/articles"
                key={item}
                className="group relative flex flex-col justify-between bg-ink p-6 sm:p-8 transition-all duration-300 hover:bg-ivory/5 min-h-[180px] sm:min-h-[220px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs sm:text-sm font-semibold !text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-ivory/5 transition-transform group-hover:bg-gold/20 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <i className="fa-solid fa-arrow-up-right-from-square text-xs text-ivory/50 group-hover:!text-gold" />
                  </div>
                </div>
                <Title level={3} className="mt-8 sm:mt-12 font-display text-lg sm:text-xl font-normal !text-ivory group-hover:!text-gold transition-colors">
                  {item}
                </Title>
                <div className="mt-4 sm:mt-6 h-0.5 w-8 bg-gold/40 transition-all duration-300 group-hover:w-full group-hover:bg-gold" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SELECTED WRITING SECTION ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:pb-8 sm:flex-row sm:items-end" >
            <div>
              <Text className="eyebrow block text-primary text-xs">Selected Writing / The Archive</Text>
              <Title level={2} className="mt-2 sm:mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-normal italic">
                From the Journal
              </Title>
              <Paragraph className="mt-2 text-muted-foreground m-0 text-sm sm:text-base">
                Stories, observations and ideas from Faisal’s evolving archive.
              </Paragraph>
            </div>
            <Link to="/articles" className="mt-2 sm:mt-0">
              <Button size="large" className="rounded-lg font-medium w-full sm:w-auto">
                View All Articles <i className="fa-solid fa-arrow-right ml-2 text-xs" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 sm:mt-10 grid gap-3 sm:grid-cols-2">
            {articles.slice(0, 4).map((article, i) => (
              <div key={article.slug} className="h-full" >
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MEDIA PERSONALITY SECTION ================= */}
      <section className="overflow-hidden bg-secondary/50 py-12 sm:py-16 lg:py-20 border-y border-border">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24 grid items-center gap-8 sm:gap-12 lg:grid-cols-12">

          <div className="lg:col-span-6">
            <Text className="eyebrow block text-primary text-xs">Media Personality</Text>
            <Title level={2} className="mt-3 sm:mt-4 font-display text-3xl sm:text-5xl lg:text-6xl">
              Beyond the Screen
            </Title>
            <Paragraph className="mt-4 sm:mt-6 text-lg sm:text-xl leading-relaxed text-foreground font-medium">
              Television was one chapter. Digital media opened another.
            </Paragraph>
            <Paragraph className="mt-3 sm:mt-4 leading-relaxed text-muted-foreground text-sm sm:text-base">
              TV talk show host, broadcaster, vlogger, political & social analyst and digital creator — with the curiosity to move between formats without losing the thread.
            </Paragraph>
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
              {["Television", "Broadcasting", "Digital", "Writing"].map((x) => (
                <span key={x} className="rounded-md border border-border bg-card px-3 py-1.5 sm:px-4 sm:py-2 text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
                  {x}
                </span>
              ))}
            </div>
            <div className="mt-8 sm:mt-10">
              <Link to="/media" className="inline-block w-full sm:w-auto">
                <Button type="primary" size="large" className="h-12 w-full sm:w-auto px-8 rounded-lg font-medium shadow-md">
                  Explore Media Journey
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6" >
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-xl">
              <img
                src={portrait}
                alt="Faisal Qureshi in studio portrait"
                loading="lazy"
                className="h-[320px] sm:h-[420px] lg:h-[480px] w-full object-cover object-top grayscale-[20%] transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <Text className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 rounded-lg bg-ink/90 border border-ivory/10 px-3.5 py-2 sm:px-5 sm:py-3 text-[0.65rem] sm:text-xs font-bold uppercase tracking-widest !text-gold shadow-lg backdrop-blur-sm">
                Host • Broadcaster • Creator
              </Text>
            </div>
          </div>

        </div>
      </section>

      {/* ================= THREE FAISAL QURESHIS SECTION ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24 grid gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-lg">
              <img
                src={threeFaisals}
                alt="The three Faisal Qureshis of Pakistani media together"
                loading="lazy"
                className="aspect-4/3 w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-md bg-burgundy/90 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 text-[0.65rem] sm:text-xs font-bold uppercase tracking-wider !text-ivory">
                A Familiar Confusion
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Text className="eyebrow block text-primary text-xs">One Name, Three Stories</Text>
            <Title level={2} className="mt-3 sm:mt-4 font-display text-3xl sm:text-5xl">
              Three Faisal Qureshis.
            </Title>
            <Paragraph className="mt-3 sm:mt-4 leading-relaxed text-muted-foreground text-sm sm:text-base">
              Pakistani media has at least three prominent individuals named Faisal or Faysal Qureshi. They are colleagues and friends who have appeared on television together — yet are still often confused with one another.
            </Paragraph>

            <div className="mt-6 sm:mt-8 space-y-3">
              {[
                { name: "Faysal Quraishi", role: "Actor / TV Host", isMe: false },
                { name: "Faisal Qureshi", role: "Film-maker / Actor", isMe: false },
                { name: "Faisal Qureshi", role: "Host / Journalist / Broadcaster — This is me.", isMe: true },
              ].map(({ name, role, isMe }) => (
                <div
                  key={role}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 rounded-xl border p-3.5 sm:p-4 transition-all ${isMe
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border/80 bg-card/60"
                    }`}
                >
                  <div className="flex items-center gap-2">
                    {isMe && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                    <Text className={`font-display text-base sm:text-lg ${isMe ? "font-bold text-primary" : "font-medium"}`}>
                      {name}
                    </Text>
                  </div>
                  <Text className={`text-xs sm:text-sm ${isMe ? "font-semibold text-primary" : "text-muted-foreground"}`}>
                    {role}
                  </Text>
                </div>
              ))}
            </div>

            <div className="mt-6 sm:mt-8">
              <a
                href="https://faisalqureshi.com/the-three-faisal-qureshis-of-pakistani-media/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:underline"
              >
                Read the Full Story <i className="fa-solid fa-arrow-up-right-from-square text-xs" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ================= MINDMAP / CONSTELLATION CONTENT ================= */}
      <MindmapConstellationContent />

      {/* ================= SOCIAL BANNER ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24 bg-ink text-ivory">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24 text-center" >
          <Text className="eyebrow block !text-gold text-xs">Social Presence</Text>
          <Title level={2} className="mt-3 sm:mt-4 font-display text-3xl sm:text-6xl lg:text-7xl !text-ivory">
            Let’s Stay Connected.
          </Title>
          <Paragraph className="mx-auto mt-4 sm:mt-6 max-w-xl text-base sm:text-lg !text-ivory/70 leading-relaxed">
            Follow conversations, behind-the-scenes insights, and video updates across platforms.
          </Paragraph>
          <div className="mt-8">
            <Link to="/social" className="inline-block w-full sm:w-auto">
              <Button type="primary" size="large" className="h-12 w-full sm:w-auto px-8 rounded-lg font-medium shadow-lg">
                Connect with Faisal <i className="fa-solid fa-arrow-right ml-2 text-xs" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CALLOUT ================= */}
      <section className="overflow-hidden py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-16 xl:px-24">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-12 lg:p-16 text-center shadow-sm" >
            <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4 sm:mb-6">
              <i className="fa-solid fa-wand-magic-sparkles text-xl sm:text-2xl" />
            </div>
            <Title level={2} className="mx-auto max-w-3xl font-display text-2xl sm:text-4xl lg:text-5xl">
              Have Something Worth Talking About?
            </Title>
            <Paragraph className="mx-auto mt-3 sm:mt-4 max-w-xl leading-relaxed text-muted-foreground text-sm sm:text-base">
              For collaborations, broadcasting invitations, media inquiries or simply to exchange ideas, feel free to reach out.
            </Paragraph>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button type="primary" size="large" className="h-12 w-full sm:w-auto px-8 rounded-lg font-medium">
                  Get in Touch
                </Button>
              </Link>
              <a href="https://x.com/faisalqureshi" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                <Button size="large" className="h-12 w-full sm:w-auto px-8 rounded-lg font-medium">
                  <i className="fa-brands fa-x-twitter mr-2" /> Follow on X
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}