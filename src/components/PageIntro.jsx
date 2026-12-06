import React from "react";
import { Typography } from "antd";

const { Title, Paragraph, Text } = Typography;


const PageIntro = ({ eyebrow, title, children }) => {
  return (
    <section className="bg-ink pt-20 text-ivory relative overflow-hidden">
      {/* Decorative radial background glow */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none" 
        aria-hidden="true"
      />

      <div
        className="page-container border-x border-ivory/15 px-6 pb-20 pt-8 sm:px-12 sm:pb-28 relative z-10"
        
      >
        {/* Eyebrow Header with Dot Accent */}
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
          <Text className="eyebrow !text-gold tracking-[0.25em]">
            Private Journal / {eyebrow}
          </Text>
        </div>

        {/* Display Title */}
        <Title
          level={1}
          className="!mt-7 !mb-0 max-w-5xl !font-display !text-ivory !text-4sxl sm:!text-4xl lg:!text-5xl !font-normal italic !leading-[1.08] tracking-tight"
        >
          {title}
        </Title>

        {/* Intro Subtitle / Lead Paragraph */}
        {children && (
          <div className="mt-9 max-w-2xl border-l border-gold pl-6 text-ivory/70">
            <Paragraph className="!mb-0 !text-ivory/80 text-lg leading-8 font-sans font-light">
              {children}
            </Paragraph>
          </div>
        )}
      </div>
    </section>
  );
};

export default PageIntro;