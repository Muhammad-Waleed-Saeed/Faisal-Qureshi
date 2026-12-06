import { useEffect, useMemo, useRef, useState } from "react";
import { Typography, ConfigProvider } from "antd";
import { CATEGORY_NODES, NETWORK_CONNECTIONS } from "@/data/Mindmap";

const { Title, Paragraph, Text } = Typography;

const getPath = (a, b, bend = 0.2) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.hypot(dx, dy);

  if (!distance) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;

  const midX = (a.x + b.x) / 2;
  const midY = (a.y + b.y) / 2;
  const offset = distance * bend;

  return `M ${a.x} ${a.y}    Q ${midX - (dy / distance) * offset}      ${midY + (dx / distance) * offset}    ${b.x} ${b.y}`;
};

const MindmapConstellationContent = () => {
  const [selected, setSelected] = useState("conscious");
  const [hovered, setHovered] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [size, setSize] = useState({ width: 1000, height: 650 });

  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const update = () => {
      const width = containerRef.current.offsetWidth;
      setIsMobile(width < 640);
      setSize({ width, height: width < 640 ? 520 : 700 })
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const nodes = useMemo(() => CATEGORY_NODES.map((node) => ({ ...node, x: (node.xPct / 100) * size.width, y: (node.yPct / 100) * size.height })), [size]);
  const activeNode = CATEGORY_NODES.find((node) => node.id === selected) || CATEGORY_NODES[1];
  const isConnected = (from, to) => from === selected || to === selected || from === hovered || to === hovered;

  return (
    <div className="min-h-screen bg-background pb-16 text-foreground">
      <header className="mx-auto max-w-4xl px-5 pb-7 pt-10 text-center sm:pb-8 sm:pt-12">
        <Text className="eyebrow !mb-2 !block !text-gold">Ideas in Constellation</Text>
        <Title level={1} className="!m-0 !font-display !text-4xl !font-normal !tracking-tight !text-foreground sm:!text-5xl">My Mindmap</Title>
        <Paragraph className="mx-auto !mb-0 !mt-3 max-w-xl !text-sm !font-light !leading-relaxed !text-muted-foreground sm:!text-lg">An evolving map of ideas, questions, beliefs and curiosities.</Paragraph>
      </header>
      <div ref={containerRef} className="page-container journal-frame relative min-h-[520px] overflow-hidden bg-ink sm:min-h-[700px]">
        <div className="absolute inset-0 bg-cover bg-center opacity-[0.07] blur-md" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/90 to-ink" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(var(--color-gold)_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="pointer-events-none absolute left-1/2 top-5 z-30 w-[85%] -translate-x-1/2 text-center sm:top-7">
          <Text className="eyebrow !block !text-[9px] !text-gold/70 sm:!text-[11px]">Selected Node</Text>
          <h2 className="mt-1 truncate font-display text-base font-medium tracking-wide text-ivory sm:text-2xl">{activeNode.label}</h2>
        </div>
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox={`0 0 ${size.width} ${size.height}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="activeArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity=".65" />
              <stop offset="50%" stopColor="var(--color-gold)" />
              <stop offset="100%" stopColor="var(--color-burgundy)" stopOpacity=".8" />
            </linearGradient>
            <linearGradient id="passiveArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity=".14" />
              <stop offset="100%" stopColor="var(--color-burgundy)" stopOpacity=".08" />
            </linearGradient>
            <filter id="nodeGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {NETWORK_CONNECTIONS.map(([from, to, bend], index) => {
            const a = nodes.find((node) => node.id === from);
            const b = nodes.find((node) => node.id === to);
            if (!a || !b) return null;
            const active = isConnected(from, to);
            const hideOnMobile = isMobile && !active && !(from === "center" || to === "center");
            if (hideOnMobile) return null;
            const path = getPath(a, b, bend);
            return (
              <g key={index}>
                {active && (<path d={path} fill="none" stroke="var(--color-gold)" strokeWidth={isMobile ? 4 : 5} strokeOpacity=".28" filter="url(#nodeGlow)" />)}
                <path d={path} fill="none" stroke={`url(#${active ? "activeArc" : "passiveArc"})`} strokeWidth={active ? 2 : 1} strokeDasharray={active ? "none" : "4 5"} />
                {active && (<path d={path} fill="none" stroke="var(--color-ivory)" strokeWidth={2.5} strokeDasharray="7 110" strokeLinecap="round" className="animate-[dash_3s_linear_infinite]" />)}
              </g>
            );
          })}
        </svg>

        <div className="absolute inset-0 z-20">
          {nodes.map((node) => {
            const isCenter = node.isCenter;
            const isSelected = selected === node.id;
            const isHovered = hovered === node.id;

            return (
              <div key={node.id} className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300" style={{ left: `${node.xPct}%`, top: `${node.yPct}%`, }}>
                {isCenter ? (
                  <button onClick={() => setSelected(node.id)} onMouseEnter={() => setHovered(node.id)} onMouseLeave={() => setHovered(null)} className="group relative flex size-28 items-center justify-center rounded-full sm:size-44">
                    <div className="absolute inset-0 animate-ping rounded-full bg-gold/10" />
                    <div className="absolute -inset-2 rounded-full bg-gold/10 blur-xl sm:-inset-3" />
                    <div className="absolute inset-0 rounded-full border border-gold/50 bg-ink/95 shadow-[0_0_35px_color-mix(in_srgb,var(--color-gold)_20%,transparent)] sm:shadow-[0_0_45px_color-mix(in_srgb,var(--color-gold)_25%,transparent)]" />
                    <div className="relative flex size-[86%] items-center justify-center rounded-full bg-gold p-3 text-center font-display font-bold text-ink shadow-inner transition-transform duration-300 group-hover:scale-105 sm:p-4">
                      <span className="text-[10px] uppercase leading-tight tracking-[0.12em] sm:text-lg sm:tracking-wider">{node.label}</span>
                    </div>
                  </button>
                ) : (
                  <button onClick={() => setSelected(node.id)} onMouseEnter={() => setHovered(node.id)} onMouseLeave={() => setHovered(null)} className={`group relative flex items-center justify-center rounded-full transition-all duration-300 ${isSelected ? "z-30 size-[72px] sm:size-28" : "z-20 size-[48px] hover:scale-110 sm:size-20"}`}>
                    <div className={`absolute inset-0 rounded-full transition-all duration-500 ${isSelected ? "bg-gold/20 blur-md" : "group-hover:bg-gold/10 group-hover:blur-sm"}`} />
                    <div className={`relative flex size-full items-center justify-center rounded-full border p-1.5 text-center backdrop-blur-md transition-all duration-300 ${isSelected ? "border-gold bg-gold text-ink shadow-xl" : isHovered ? "border-gold/80 bg-ink text-gold shadow-lg" : "border-ivory/20 bg-ink/90 text-ivory hover:border-gold/50"}`}>
                      <span className={`uppercase leading-[1.05] transition-all ${isSelected ? "max-w-[90%] text-[9px] font-bold tracking-tight sm:text-sm" : "max-w-[90%] text-[7px] font-medium tracking-tight sm:text-xs"}`}>{node.label}</span>
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div >
  );
};

export default MindmapConstellationContent;