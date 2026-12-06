import { Link } from "react-router-dom";
import { Card, Tag, Typography } from "antd";

const { Title, Paragraph, Text } = Typography;

const ArticleCard = ({ article, featured = false }) => {
    return (
        <Card
            className={`editorial-card group h-full overflow-hidden ${featured ? "md:grid md:grid-cols-2" : ""
                }`}
            styles={{ body: { padding: 0 } }}
        >
            <div
                className={`overflow-hidden bg-secondary ${featured ? "min-h-72" : "aspect-[4/3]"
                    }`}
            >
                {article.image ? (
                    <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale-[25%] transition duration-700 group-hover:scale-[1.025] group-hover:grayscale-0"
                    />
                ) : (
                    <div className="flex h-full min-h-52 items-end p-6 text-muted-foreground">
                        <Text className="!font-display !text-5xl italic !text-muted-foreground">
                            FQ
                        </Text>
                    </div>
                )}
            </div>

            <div className="flex min-h-64 flex-col p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <Tag variant="filled">{article.category}</Tag>
                    <Text className="text-xs uppercase tracking-[0.16em] !text-muted-foreground">
                        {article.date}
                    </Text>
                </div>

                <Title
                    level={3}
                    className={`!mb-0 !font-display !font-normal leading-tight !text-foreground transition-colors group-hover:!text-primary ${featured ? "!text-3xl sm:!text-4xl" : "!text-2xl"
                        }`}
                >
                    {article.title}
                </Title>

                <Paragraph className="mt-4 line-clamp-3 leading-7 !text-muted-foreground">
                    {article.excerpt}
                </Paragraph>
            </div>
        </Card>
    );
}

export default ArticleCard;