const AXES = [
  { key: "technical", label: "Technical" },
  { key: "communication", label: "Communication" },
  { key: "confidence", label: "Confidence" },
  { key: "problemSolving", label: "Problem Solving" },
  { key: "clarity", label: "Clarity" },
];

const SIZE = 300;
const CENTER = SIZE / 2;
const RADIUS = 108;

const angleFor = (index) => (Math.PI * 2 * index) / AXES.length - Math.PI / 2;

const point = (index, ratio) => {
  const angle = angleFor(index);
  return {
    x: CENTER + Math.cos(angle) * RADIUS * ratio,
    y: CENTER + Math.sin(angle) * RADIUS * ratio,
  };
};

const SkillRadar = ({ skills = {} }) => {
  const rings = [0.25, 0.5, 0.75, 1];

  const polygonPoints = AXES.map((axis, index) => {
    const value = Math.max(0, Math.min(100, Number(skills[axis.key] || 0)));
    const p = point(index, value / 100);
    return `${p.x},${p.y}`;
  }).join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full max-w-xs"
        role="img"
        aria-label="Skill radar chart"
      >
        {rings.map((ring) => (
          <polygon
            key={ring}
            points={AXES.map((_, index) => {
              const p = point(index, ring);
              return `${p.x},${p.y}`;
            }).join(" ")}
            fill="none"
            stroke="#C8E6C9"
            strokeWidth="1"
          />
        ))}

        {AXES.map((_, index) => {
          const p = point(index, 1);
          return (
            <line
              key={index}
              x1={CENTER}
              y1={CENTER}
              x2={p.x}
              y2={p.y}
              stroke="#C8E6C9"
              strokeWidth="1"
            />
          );
        })}

        <polygon
          points={polygonPoints}
          fill="rgba(76, 175, 80, 0.28)"
          stroke="#2E7D32"
          strokeWidth="2"
        />

        {AXES.map((axis, index) => {
          const value = Math.max(0, Math.min(100, Number(skills[axis.key] || 0)));
          const p = point(index, value / 100);
          return (
            <circle key={axis.key} cx={p.x} cy={p.y} r="3.5" fill="#2E7D32" />
          );
        })}

        {AXES.map((axis, index) => {
          const p = point(index, 1.22);
          return (
            <text
              key={`${axis.key}-label`}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-gray-600"
              fontSize="10"
            >
              {axis.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

export default SkillRadar;
