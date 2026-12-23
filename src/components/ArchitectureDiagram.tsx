import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ArchitectureProps {
  architecture: {
    caption: string;
    nodes: { id: string; label: string; sub: string; x: number; y: number }[];
    edges: [string, string][];
  };
  reducedMotion?: boolean;
}

export default function ArchitectureDiagram({
  architecture,
  reducedMotion = false,
}: ArchitectureProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (reducedMotion || !svgRef.current) return undefined;

    const ctx = gsap.context(() => {
      const paths = svgRef.current!.querySelectorAll<SVGPathElement>('.arch-edge');
      const nodes = svgRef.current!.querySelectorAll('.arch-node');

      paths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(nodes, { opacity: 0, y: 8 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.to(nodes, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
      }).to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power2.inOut',
        },
        '-=0.35'
      );
    }, svgRef);

    return () => ctx.revert();
  }, [architecture, reducedMotion]);

  const nodeMap = Object.fromEntries(architecture.nodes.map((n) => [n.id, n]));
  const boxW = 148;
  const boxH = 56;

  return (
    <div className="border border-[#BDBABA]/25 bg-[#121114] p-5 sm:p-8">
      <p className="editorial-label text-[#C8A97E] mb-5">{architecture.caption}</p>
      <div className="overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox="0 0 930 270"
          role="img"
          aria-label={architecture.caption}
          className="w-full min-w-[640px] h-auto"
        >
          <defs>
            <marker
              id="arch-arrow-crimson"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L7,3 z" fill="#8E1B3A" />
            </marker>
          </defs>

          {architecture.edges.map(([fromId, toId]) => {
            const from = nodeMap[fromId];
            const to = nodeMap[toId];
            if (!from || !to) return null;
            const x1 = from.x + boxW;
            const y1 = from.y + boxH / 2;
            const x2 = to.x - 4;
            const y2 = to.y + boxH / 2;
            const midX = (x1 + x2) / 2;

            return (
              <path
                key={`${fromId}-${toId}`}
                d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke="#8E1B3A"
                strokeOpacity="0.8"
                strokeWidth="1.4"
                markerEnd="url(#arch-arrow-crimson)"
                className="arch-edge"
              />
            );
          })}

          {architecture.nodes.map((node) => (
            <g key={node.id} className="arch-node">
              <rect
                x={node.x}
                y={node.y}
                width={boxW}
                height={boxH}
                rx="3"
                fill="#0D0C0E"
                stroke="#C8A97E"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x={node.x + boxW / 2}
                y={node.y + 24}
                textAnchor="middle"
                fill="#F3EDE2"
                fontSize="12"
                fontFamily="Inter, system-ui, sans-serif"
                fontWeight="500"
              >
                {node.label}
              </text>
              <text
                x={node.x + boxW / 2}
                y={node.y + 41}
                textAnchor="middle"
                fill="#C8A97E"
                fontSize="10"
                fontFamily="Inter, system-ui, sans-serif"
                letterSpacing="0.04em"
              >
                {node.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
