import { Button, Card, Typography } from "antd";
import PageIntro from "@/components/PageIntro";
import { socialGroups } from "@/data/SiteData";

const { Title, Paragraph, Text } = Typography;

const platformConfig = {
  X: { icon: "fa-brands fa-x-twitter", badgeColor: "black" },
  Instagram: { icon: "fa-brands fa-instagram", badgeColor: "magenta" },
  Facebook: { icon: "fa-brands fa-facebook-f", badgeColor: "blue" },
  YouTube: { icon: "fa-brands fa-youtube", badgeColor: "red" },
  TikTok: { icon: "fa-brands fa-tiktok", badgeColor: "dark" },
};

export function ContactPage() {
  const preferred =
    socialGroups
      .find((group) => group.title === "Urdu")
      ?.accounts.filter((a) =>
        ["X", "Instagram", "Facebook", "YouTube", "TikTok"].includes(a.platform)
      ) ?? [];

  return (
    <>
      <PageIntro eyebrow="Get in Touch" title="Let’s Connect."children="Whether you have a collaboration idea, media inquiry, or just want to say hello, reaching out via social channels is the fastest way to connect." />

      <section className="overflow-hidden section-space py-12">
        <div className="page-container grid gap-12 lg:grid-cols-12 items-start">

          {/* Left Column - Hero Message & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
              <i className="fa-solid fa-paper-plane text-sm" />
              <span className="text-xs font-semibold uppercase tracking-wider">Social First Reachout</span>
            </div>

            <Title level={2} className="!mt-2 font-display !text-3xl sm:!text-4xl !font-bold">
              Have something worth talking about?
            </Title>

            <Paragraph className="text-base leading-relaxed text-muted-foreground">
              Direct messaging across social channels allows for quicker response times and streamlined communication for general inquiries and partnerships.
            </Paragraph>

            <div className="rounded-xl border border-border p-5 bg-slate-50/50 dark:bg-zinc-900/50 space-y-3">
              <div className="flex items-center gap-3 text-sm font-semibold">
                <i className="fa-solid fa-clock text-primary" />
                <span>Typical Response Time</span>
              </div>
              <Paragraph className="!mb-0 text-xs text-muted-foreground">
                Messages on X (Twitter) and Instagram are generally reviewed within 24–48 hours.
              </Paragraph>
            </div>
          </div>

          {/* Right Column - Social Cards Grid */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {preferred.map((a) => {
              const config = platformConfig[a.platform] || {
                icon: "fa-solid fa-share-nodes",
                badgeColor: "default",
              };

              return (
                <Card
                  key={a.url}
                  hoverable
                  className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-zinc-800 dark:text-zinc-200">
                        <i className={`${config.icon} text-lg`} />
                      </div>
                      <div>
                        <Text className="text-xs uppercase font-medium tracking-wider text-muted-foreground block">
                          {a.platform}
                        </Text>
                        <Title level={5} className="!mb-0 !mt-0 font-display !text-base">
                          {a.handle}
                        </Title>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <Text className="text-xs text-muted-foreground">Direct Link</Text>
                    <Button
                      type="link"
                      size="small"
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!px-0 flex items-center gap-1 font-semibold group-hover:text-primary"
                    >
                      Connect
                      <i className="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

        </div>
      </section>
    </>
  );
}

export default ContactPage;