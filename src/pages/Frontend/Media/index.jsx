import { Link } from "react-router-dom";
import { Button, Card, Typography, Tag, Space } from "antd";
import PageIntro from "@/components/PageIntro";
import { portrait } from "@/data/SiteData";

const { Title, Paragraph, Text } = Typography;

const areas = [
  {
    id: "01",
    icon: "fa-solid fa-tv",
    title: "Television",
    copy: "Years spent around live conversations, public questions, and the particular energy of prime-time broadcast screens.",
    tags: ["Live Broadcasts", "Prime Time", "Interviews"],
  },
  {
    id: "02",
    icon: "fa-solid fa-radio",
    title: "Broadcasting",
    copy: "The discipline of listening closely, asking clearly, and making complex public ideas accessible to broad audiences.",
    tags: ["Radio", "Audio Storytelling", "Moderation"],
  },
  {
    id: "03",
    icon: "fa-solid fa-video",
    title: "Digital Creation",
    copy: "A wider canvas for independent ideas, direct connection, and long-form stories that do not fit a tight broadcast clock.",
    tags: ["Documentaries", "Web Series", "Digital Essays"],
  },
  {
    id: "04",
    icon: "fa-solid fa-microphone-lines",
    title: "Vlogging & Commentary",
    copy: "Personal observation meets the immediacy of a camera — curious, unscripted, conversational, and distinctly human.",
    tags: ["Video Essays", "Field Vlogs", "Opinion"],
  },
  {
    id: "05",
    icon: "fa-solid fa-comments",
    title: "Public Conversations",
    copy: "Politics, society, faith, technology, and daily life — examined without pretending every complex question has a simple answer.",
    tags: ["Panel Discussions", "Keynotes", "Public Forums"],
  },
];

const AreaCard = ({ area }) => (
  <Card className={`!rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:!shadow-lg ${area.featured ? "!border-slate-300 bg-slate-900 text-white" : "!border-slate-200/80 bg-white"}`}>
    <div className="flex h-full flex-col justify-between space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${area.featured ? "bg-amber-400 text-slate-950" : "bg-amber-500/10 text-amber-600"}`}>
            <i className={area.icon} />
          </div>
          <Text className="font-mono text-xs font-bold text-slate-400">{area.id}</Text>
        </div>
        <div>
          <Title level={3} className="!mb-3 !font-display !text-2xl  !text-slate-900">{area.title}</Title>
          <Paragraph className="!mb-0 !text-sm !leading-relaxed !text-slate-600">{area.copy}</Paragraph>
        </div>
      </div>

      <Space wrap size={[0, 6]}>
        {area.tags.map((tag) => (
          <Tag key={tag} className="!rounded-md !border-0 !px-2.5 !py-0.5 !text-xs !font-medium !bg-slate-100 !text-slate-600">
            {tag}
          </Tag>
        ))}
      </Space>
    </div>
  </Card >
);

export function MediaPage() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <PageIntro eyebrow="Media & Appearances" title="On Screen. Behind the Mic. Beyond the Feed." children="Television was one chapter. Digital media opened another. Exploring the evolving space where journalism, public debate, and independent media meet." />
      <section className="py-12 md:py-16">
        <div className="page-container">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="group relative min-h-[480px] overflow-hidden rounded-2xl bg-slate-900 shadow-xl lg:col-span-7 lg:min-h-[580px]">
              <img src={portrait} alt="Faisal Qureshi - Media & Broadcasting" className="absolute inset-0 h-full w-full object-cover object-top opacity-95 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <span className="absolute left-6 top-6 z-10 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-amber-400 backdrop-blur-md">
                <i className="fa-solid fa-circle animate-pulse text-[8px]" />
                Broadcast & Digital
              </span>

              <div className="absolute inset-x-0 bottom-0 z-10 space-y-3 p-8">
                <Text className="block font-mono text-xs uppercase tracking-widest text-amber-400">
                  Media • Ideas • Life
                </Text>
                <Title
                  level={2}
                  className="!mb-2 !mt-1 !font-display !text-xl !text-white md:!text-3xl"
                >
                  A career expressed through many formats.
                </Title>
                <Paragraph className="!mb-0 max-w-lg !text-sm !text-slate-300 md:!text-base">
                  Navigating the transition from traditional television
                  newsrooms to direct, independent digital storytelling.
                </Paragraph>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
              <Card className="!rounded-2xl !border-slate-200/80 bg-white !p-2 !shadow-sm transition-shadow hover:!shadow-md">
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-xl text-amber-600">
                    <i className="fa-solid fa-quote-left" />
                  </div>
                  <Title level={3} className="!mb-2 !font-display !text-xl !text-slate-900">
                    "Asking clear questions matters more than offering fast, easy answers."
                  </Title>
                  <Paragraph className="!text-sm !leading-relaxed !text-slate-600">
                    Media should broaden perspective rather than deepen
                    divisions. Every platform — whether a TV screen or a phone
                    camera — offers a unique chance to listen carefully.
                  </Paragraph>
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4 pt-10 sm:pt-0">
                {[
                  ["Formats", "TV, Audio & Web", "Multi-channel reach"],
                  ["Approach", "Unscripted", "Thought-provoking"],
                ].map(([label, value, caption]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
                  >
                    <Text className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                      {label}
                    </Text>
                    <Text className="mt-1 block text-2xl font-bold text-slate-900">
                      {value}
                    </Text>
                    <Text className="mt-1 block text-xs font-medium text-amber-600">
                      {caption}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/60 bg-white py-12">
        <div className="page-container space-y-10">
          <div className="max-w-2xl">
            <Text className="block font-mono text-xs! font-semibold uppercase tracking-wider text-amber-600">
              Core Competencies
            </Text>
            <Title
              level={2}
              className="!mt-2 !font-display !text-2xl !text-slate-900 md:!text-3xl"
            >
              Where Conversations Happen
            </Title>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((area) => (
              <AreaCard key={area.title} area={area} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />

        <div className="page-container relative z-10 mx-auto max-w-3xl space-y-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-amber-400">
            <i className="fa-solid fa-satellite-dish" />
            Stay Updated
          </span>

          <Title
            level={2}
            className="!mb-0 !font-display !text-3xl !leading-tight !text-white md:!text-5xl"
          >
            Follow the latest work as it unfolds.
          </Title>

          <Paragraph className="mx-auto max-w-xl !text-base !text-slate-400 md:!text-lg">
            Stay connected across social channels, video series, live
            appearances, and upcoming independent media projects.
          </Paragraph>

          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Link to="/social">
              <Button
                type="primary"
                size="large"
                className="flex !h-12 items-center gap-2 !rounded-xl !border-0 !bg-amber-500 !px-8 !font-semibold !text-slate-950 shadow-lg shadow-amber-500/20 hover:!bg-amber-400"
              >
                Follow My Latest Work
                <i className="fa-solid fa-arrow-right text-xs" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MediaPage;
