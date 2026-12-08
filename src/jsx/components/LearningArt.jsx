import React from "react";
export function Buddy() {
  return (
    <svg viewBox="0 0 200 180" aria-hidden="true">
      <ellipse cx="100" cy="163" rx="64" ry="8" fill="#a3d3c2" />
      <path d="M45 74 35 20l48 29m72 25 10-54-48 29" fill="#148b82" />
      <ellipse cx="100" cy="102" rx="66" ry="63" fill="#25a799" />
      <ellipse cx="100" cy="121" rx="40" ry="40" fill="#b9ebd9" />
      <circle cx="75" cy="80" r="23" fill="white" />
      <circle cx="125" cy="80" r="23" fill="white" />
      <circle cx="78" cy="82" r="9" fill="#24445b" />
      <circle cx="122" cy="82" r="9" fill="#24445b" />
      <circle cx="81" cy="78" r="3" fill="white" />
      <circle cx="125" cy="78" r="3" fill="white" />
      <path d="m91 99 9 12 9-12" fill="#f8ba50" />
      <path
        d="M64 153h19m34 0h19"
        stroke="#edaa42"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M43 109 22 94m135 15 21-15"
        stroke="#148b82"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="m169 34 4 9 10 1-8 7 2 10-8-5-9 5 2-10-8-7 11-1Z"
        fill="#ffc34d"
      />
    </svg>
  );
}
export function ShapeArt({ name, color = "#8176df" }) {
  return (
    <svg className="shape-picture" viewBox="0 0 120 120" aria-hidden="true">
      {name === "Circle" ? (
        <circle cx="60" cy="60" r="44" fill={color} />
      ) : name === "Triangle" ? (
        <path d="M60 12 112 105H8Z" fill={color} />
      ) : name === "Star" ? (
        <path
          d="m60 7 16 33 36 5-26 26 6 36-32-17-32 17 6-36L8 45l36-5Z"
          fill={color}
        />
      ) : (
        <rect
          x={name === "Rectangle" ? 5 : 17}
          y={name === "Rectangle" ? 28 : 17}
          width={name === "Rectangle" ? 110 : 86}
          height={name === "Rectangle" ? 64 : 86}
          rx="10"
          fill={color}
        />
      )}
    </svg>
  );
}
export function AppleIcon({ fill = "#ee7070", dim = false }) {
  return (
    <svg viewBox="0 0 60 64" aria-hidden="true" className={dim ? "apple-dim" : ""}>
      <path d="M30 17C8 1-7 41 14 57c8 7 11 0 16 0s8 7 16 0C67 41 52 1 30 17" fill={fill} />
      <path d="M30 18V6" stroke="#716444" strokeWidth="4" strokeLinecap="round" />
      <path d="M31 9C34-2 48 1 48 1S46 13 31 9" fill="#50a874" />
      {dim && <path d="M8 8 52 58M52 8 8 58" stroke="#5d5d82" strokeWidth="6" strokeLinecap="round" />}
    </svg>
  );
}
const Apples = ({ count, fill, dimFrom = Infinity }) => (
  <div className="apple-group">
    {Array.from({ length: count }, (_, i) => (
      <AppleIcon key={i} fill={fill} dim={i >= dimFrom} />
    ))}
  </div>
);
export function BlocksArt({ n }) {
  return (
    <div className="blocks" role="img" aria-label={`${Math.floor(n / 10)} tens and ${n % 10} ones`}>
      {Array.from({ length: Math.floor(n / 10) }, (_, i) => (
        <span className="ten-bar" key={i}>
          {Array.from({ length: 10 }, (_, j) => <i key={j} />)}
        </span>
      ))}
      {n % 10 > 0 && (
        <span className="ones">
          {Array.from({ length: n % 10 }, (_, j) => <i key={j} />)}
        </span>
      )}
    </div>
  );
}
export function ArrayArt({ rows, cols }) {
  return (
    <div className="dot-array" role="img" aria-label={`${rows} rows of ${cols}`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: rows * cols }, (_, i) => <i key={i} className={`r${Math.floor(i / cols) % 5}`} />)}
    </div>
  );
}
export function CalcArt({ item }) {
  const { op, a, b, res } = item;
  const sign = { add: "+", sub: "−", mul: "×", div: "÷" }[op];
  let body;
  if (op === "add")
    body = (<><Apples count={a} /><span className="calc-sign">+</span><Apples count={b} fill="#f2a43a" /></>);
  else if (op === "sub")
    body = <Apples count={a} dimFrom={a - b} />;
  else if (op === "mul")
    body = Array.from({ length: a }, (_, i) => (
      <React.Fragment key={i}>{i > 0 && <span className="calc-sign">+</span>}<Apples count={b} fill={["#ee7070", "#f2a43a", "#50a874"][i % 3]} /></React.Fragment>
    ));
  else
    body = Array.from({ length: b }, (_, i) => (
      <React.Fragment key={i}><Apples count={res} fill={["#ee7070", "#f2a43a", "#50a874", "#6aa7f2", "#a98be8"][i % 5]} /></React.Fragment>
    ));
  return (
    <div className="calc-art" role="img" aria-label={`${a} ${sign} ${b}`}>
      {body}
    </div>
  );
}
const Sticker = ({ item }) => (
  <div className="picture-sticker" role="img" aria-label={item.word}>
    <span aria-hidden="true">{item.picture}</span>
  </div>
);
export default function LearningArt({ item, question = false, hidePicture = false, symbol = null }) {
  if (symbol)
    return (
      <div className="question-symbol" role="img" aria-label={symbol}>
        {symbol}
      </div>
    );
  switch (item.kind) {
    case "calc":
      return <CalcArt item={item} />;
    case "table":
      return <ArrayArt rows={item.t} cols={item.n} />;
    case "num":
      return item.n <= 20 ? (
        <div className="apple-group" role="img" aria-label="Apples to count">
          {Array.from({ length: item.n }, (_, i) => <AppleIcon key={i} />)}
        </div>
      ) : (
        <BlocksArt n={item.n} />
      );
    case "bletter":
      return <Sticker item={item} />;
    case "animal":
      return hidePicture ? (
        <div className="sound-sticker" role="img" aria-label="🔊">
          <span aria-hidden="true">🔊</span>
        </div>
      ) : (
        <Sticker item={item} />
      );
    default:
  }
  if (item.kind === "letter" && item.word === "Queen")
    return (
      <svg
        className="object-vector"
        viewBox="0 0 160 160"
        role="img"
        aria-label="Queen"
      >
        <path d="M30 150q0-62 50-62t50 62" fill="#a58add" />
        <path d="M40 85V60q0-45 40-45t40 45v35" fill="#795b43" />
        <ellipse cx="80" cy="72" rx="31" ry="37" fill="#efc19e" />
        <path d="m43 31 2-24 22 18L81 3l15 22 22-18-2 24Z" fill="#f1c64e" />
        <circle cx="69" cy="70" r="3" fill="#3d4653" />
        <circle cx="92" cy="70" r="3" fill="#3d4653" />
        <path
          d="M70 89q11 10 22 0"
          fill="none"
          stroke="#b96d6d"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="81" cy="23" r="4" fill="#7fa7db" />
      </svg>
    );
  if (item.kind === "letter" && item.word === "Xylophone")
    return (
      <svg
        className="object-vector"
        viewBox="0 0 200 160"
        role="img"
        aria-label="Xylophone"
      >
        {[
          "#ef717a",
          "#f19b50",
          "#f3ce55",
          "#75c79c",
          "#65bad5",
          "#7b88d6",
          "#b582d7",
        ].map((color, i) => (
          <rect
            key={color}
            x={18 + i * 24}
            y={20 + i * 5}
            width="20"
            height={120 - i * 10}
            rx="6"
            fill={color}
          />
        ))}
        <path
          d="m25 140 130-95m-30 95L45 50"
          stroke="#6b675d"
          strokeWidth="6"
        />
        <circle cx="156" cy="44" r="11" fill="#ffd37b" />
        <circle cx="43" cy="49" r="11" fill="#f497a6" />
      </svg>
    );
  if (item.kind === "letter") return <Sticker item={item} />;
  if (item.kind === "color")
    return (
      <svg
        className="balloon-picture"
        viewBox="0 0 150 180"
        role="img"
        aria-label={question ? "A colored balloon" : `${item.word} balloon`}
      >
        <ellipse cx="75" cy="65" rx="49" ry="58" fill={item.hex} />
        <path d="m75 120-7 11h14Z" fill={item.hex} />
        <path
          d="M75 130c-28 20 28 23 0 43"
          fill="none"
          stroke="#8293a3"
          strokeWidth="3"
        />
        <ellipse
          cx="54"
          cy="41"
          rx="9"
          ry="18"
          fill="#fff"
          opacity=".35"
          transform="rotate(25 54 41)"
        />
      </svg>
    );
  return <ShapeArt name={item.shapeName || item.word} />;
}
