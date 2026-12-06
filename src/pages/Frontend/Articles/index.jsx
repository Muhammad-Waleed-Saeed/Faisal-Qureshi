import { useMemo, useState } from "react";
import { Input, Pagination, Select, Tag, Typography } from "antd";
import ArticleCard from "@/components/ArticleCard";
import PageIntro from "@/components/PageIntro";
import { articles, categories } from "@/data/SiteData";

const { Title, Paragraph } = Typography;

const ArticlesPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          (category === "All" || a.category.includes(category)) &&
          `${a.title} ${a.excerpt}`.toLowerCase().includes(query.toLowerCase())
      ),
    [query, category]
  );

  const shown = filtered.slice((page - 1) * 6, page * 6);
  const featured = articles.at(0);

  return (
    <>
      <PageIntro eyebrow="Writing / Ideas / Observations" title="The Journal" children="Stories, observations and ideas from Faisal’s evolving archive." />


      <section className="section-space">
        <div className="page-container">
          {featured ? (
            <div >
              <ArticleCard article={featured} featured />
            </div>
          ) : null}

          <div className="mt-16 flex flex-col gap-4 border-y border-border py-6 md:flex-row">
            <Input
              size="large"
              prefix={<i className="fa-solid fa-magnifying-glass text-muted-foreground mr-1" />}
              placeholder="Search the journal"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              aria-label="Search articles"
            />
            <Select
              size="large"
              className="md:w-72"
              value={category}
              onChange={(v) => {
                setCategory(v);
                setPage(1);
              }}
              options={categories.map((c) => ({ value: c, label: c }))}
              aria-label="Filter by category"
            />
          </div>

          <div className="mt-6 flex gap-2 overflow-x-auto pb-3">
            {categories.slice(0, 8).map((c) => (
              <Tag
                key={c}
                className="cursor-pointer whitespace-nowrap"
                {...(category === c ? { color: "gold" } : {})}
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
              >
                {c}
              </Tag>
            ))}
          </div>

          {shown.length ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((a, i) => (
                <div
                  key={a.slug}>
                  <ArticleCard article={a} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <Title level={3} className="!mb-0 font-display">
                No stories found.
              </Title>
              <Paragraph type="secondary" className="mt-3">
                Try another phrase or category.
              </Paragraph>
            </div>
          )}

          <div className="mt-14 flex justify-center">
            <Pagination
              current={page}
              pageSize={6}
              total={filtered.length}
              hideOnSinglePage
              onChange={setPage}
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default ArticlesPage;