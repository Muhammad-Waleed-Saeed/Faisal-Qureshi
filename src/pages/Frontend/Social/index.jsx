import { Card, Typography } from "antd";
import PageIntro from "@/components/PageIntro";
import { socialGroups } from "@/data/SiteData";

const { Title, Paragraph, Text } = Typography;

// Mapping platform names to Font Awesome icon classes
const platformIcons = {
  Facebook: "fa-brands fa-facebook-f",
  Instagram: "fa-brands fa-instagram",
  YouTube: "fa-brands fa-youtube",
  TikTok: "fa-brands fa-tiktok",
  X: "fa-brands fa-x-twitter",
};

export function SocialPage() {
  return (
    <>
      <PageIntro eyebrow="Social Directory" title="Find Me Online" children="One voice, several formats, and conversations in both English and Urdu." />

      <section className="overflow-hidden section-space py-12">
        <div className="page-container space-y-16">
          {socialGroups.map((group) => (
            <div key={group.title} className="space-y-8">
              {/* Group Header */}
              <div className="flex items-center gap-5">
                <Title level={2} className="!mb-0 font-display !text-3xl sm:!text-4xl">
                  {group.title}
                </Title>
                <div className="h-px flex-1 bg-border" />
              </div>

              {/* Account Cards Grid */}
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.accounts.map((a) => {
                  const iconClass = platformIcons[a.platform] ?? "fa-solid fa-arrow-up-right-from-square";

                  return (
                    <a
                      key={a.url}
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block no-underline group"
                      
                    >
                      <Card
                        hoverable
                        className="editorial-card transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="flex items-center gap-4">
                          {/* Platform Icon Badge */}
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                            <i className={`${iconClass} text-xl`} />
                          </span>

                          {/* Info */}
                          <div className="min-w-0 flex-1">
                            <Title level={4} className="!mb-0 !mt-0 font-bold !text-base">
                              {a.platform}
                            </Title>
                            <Paragraph className="!mb-0 truncate text-sm text-muted-foreground">
                              {a.handle}
                            </Paragraph>
                          </div>

                          {/* Link Arrow */}
                          <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary group-hover:translate-x-1 transition-transform duration-300">
                            Visit <i className="fa-solid fa-arrow-right text-xs" />
                          </span>
                        </div>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default SocialPage;