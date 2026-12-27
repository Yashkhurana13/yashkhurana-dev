import Image from "next/image";
import type { Project } from "@/content/projects";

const palettes = {
  platform: "#e3e6ea",
  tender: "#e5ebe1",
  slack: "#e9e3ed",
  screenly: "#dfe8ee",
  twiggy: "#ead8ca",
};

function Check({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="7" fill="#dceadd" />
      <path d="m-3 0 2 2 4-4" fill="none" stroke="#356346" strokeWidth="1.5" />
    </g>
  );
}

export function ProjectCover({ project }: { project: Project }) {
  if (project.image)
    return (
      <div className="project-cover">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 720px) 100vw, 50vw"
        />
      </div>
    );
  return (
    <div
      className="project-cover"
      style={{ backgroundColor: palettes[project.cover] }}
    >
      <svg
        viewBox="0 0 560 340"
        role="img"
        aria-label={`${project.title}: designed product illustration`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="560" height="340" fill={palettes[project.cover]} />
        <g fontFamily="Arial, sans-serif">
          {project.cover === "platform" && (
            <>
              <path
                d="M0 290 560 70M0 340 560 120M0 240 560 20"
                stroke="#ced4dc"
                strokeWidth="1"
              />
              <g transform="translate(48 50) rotate(-5 112 109)">
                <rect
                  width="224"
                  height="218"
                  rx="9"
                  fill="#f8f9fb"
                  stroke="#bbc5d1"
                />
                <path d="M0 34H224" stroke="#d7dde5" />
                <circle cx="17" cy="17" r="3" fill="#8293a7" />
                <text x="29" y="21" fontSize="11" fill="#4d6077">
                  Deployments
                </text>
                {["web", "api", "worker"].map((app, i) => (
                  <g key={app} transform={`translate(16 ${57 + i * 47})`}>
                    <rect width="192" height="34" rx="4" fill="#e9edf2" />
                    <text x="12" y="21" fontSize="11" fill="#36485e">
                      {app}
                    </text>
                    <circle cx="116" cy="17" r="3" fill="#678b75" />
                    <text x="127" y="21" fontSize="9" fill="#526c5c">
                      healthy
                    </text>
                  </g>
                ))}
              </g>
              <g transform="translate(246 104) rotate(4 133 92)">
                <rect width="267" height="191" rx="9" fill="#2b394c" />
                <circle cx="17" cy="17" r="3" fill="#91a1b6" />
                <circle cx="29" cy="17" r="3" fill="#91a1b6" />
                <circle cx="41" cy="17" r="3" fill="#91a1b6" />
                <text
                  x="19"
                  y="54"
                  fill="#f0f3f8"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  $ deploy github repo
                </text>
                <g fill="#bbcbdc" fontSize="10" fontFamily="monospace">
                  <text x="19" y="81">
                    ↳ building container
                  </text>
                  <text x="19" y="102">
                    ↳ health checks passed
                  </text>
                  <text x="19" y="123">
                    ↳ moving traffic
                  </text>
                </g>
                <rect
                  x="18"
                  y="145"
                  width="231"
                  height="27"
                  rx="4"
                  fill="#466478"
                />
                <text
                  x="28"
                  y="162"
                  fill="#edf5fa"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  app is live
                </text>
              </g>
            </>
          )}
          {project.cover === "tender" && (
            <>
              <path
                d="M0 290 560 70M0 340 560 120M0 240 560 20"
                stroke="#cdd8c8"
                strokeWidth="1"
              />
              <g transform="translate(52 55) rotate(-5 100 90)">
                <rect
                  width="204"
                  height="218"
                  rx="9"
                  fill="#fafbf7"
                  stroke="#bec9b8"
                />
                <path d="M0 34H204" stroke="#d9dfd3" />
                <circle cx="16" cy="17" r="3" fill="#8b9e81" />
                <text x="28" y="21" fontSize="9" fill="#53644d">
                  TENDER EXPLORER
                </text>
                <text
                  x="18"
                  y="64"
                  fontSize="12"
                  fill="#263d2e"
                  fontWeight="bold"
                >
                  Find. Extract. Repeat.
                </text>
                {[88, 125, 162].map((y) => (
                  <g key={y}>
                    <rect
                      x="16"
                      y={y}
                      width="170"
                      height="27"
                      rx="4"
                      fill="#edf1e7"
                    />
                    <path d={`M27 ${y + 8}h11m-11 5h18`} stroke="#8b9e81" />
                    <path d={`M59 ${y + 9}h78m-78 6h51`} stroke="#a9b4a0" />
                  </g>
                ))}
              </g>
              <g transform="translate(248 104) rotate(4 125 80)">
                <rect width="267" height="175" rx="9" fill="#263c31" />
                <circle cx="17" cy="17" r="3" fill="#9cae99" />
                <circle cx="29" cy="17" r="3" fill="#9cae99" />
                <circle cx="41" cy="17" r="3" fill="#9cae99" />
                <text
                  x="19"
                  y="54"
                  fill="#f2f3e9"
                  fontSize="11"
                  fontFamily="monospace"
                >
                  $ agent.run(website)
                </text>
                <g fill="#b8cdb2" fontSize="10" fontFamily="monospace">
                  <text x="19" y="81">
                    ↳ exploring tender list
                  </text>
                  <text x="19" y="102">
                    ↳ writing recipe
                  </text>
                  <text x="19" y="123">
                    ↳ testing &amp; repairing
                  </text>
                </g>
                <rect
                  x="18"
                  y="141"
                  width="174"
                  height="21"
                  rx="4"
                  fill="#3d5742"
                />
                <text
                  x="27"
                  y="155"
                  fill="#e3edd6"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  recipe ready for approval
                </text>
              </g>
            </>
          )}
          {project.cover === "slack" && (
            <>
              <circle cx="280" cy="170" r="140" fill="none" stroke="#d6cddc" />
              <circle cx="280" cy="170" r="108" fill="none" stroke="#d6cddc" />
              <g transform="translate(56 66) rotate(-4 140 75)">
                <rect
                  width="303"
                  height="153"
                  rx="10"
                  fill="#fcf9fd"
                  stroke="#d5c9da"
                />
                <rect width="303" height="34" rx="10" fill="#f3edf5" />
                <text x="17" y="22" fontSize="11" fill="#66516d">
                  # people-operations
                </text>
                <rect
                  x="17"
                  y="52"
                  width="29"
                  height="29"
                  rx="8"
                  fill="#8b7195"
                />
                <path d="M26 62h11m-11 7h7" stroke="#f9f2fb" strokeWidth="2" />
                <text
                  x="57"
                  y="64"
                  fontSize="10"
                  fill="#66516d"
                  fontWeight="bold"
                >
                  HR
                </text>
                <text x="57" y="83" fontSize="11" fill="#423849">
                  @agent onboard our new joiner
                </text>
                <path
                  d="M57 105h199m-199 10h151"
                  stroke="#dcd2e1"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>
              <g transform="translate(256 158) rotate(5 118 68)">
                <rect
                  width="247"
                  height="130"
                  rx="10"
                  fill="#fffefa"
                  stroke="#cdc5cb"
                />
                <text
                  x="20"
                  y="27"
                  fontSize="12"
                  fill="#423849"
                  fontWeight="bold"
                >
                  A warm welcome. All set.
                </text>
                {[
                  "Company email created",
                  "Slack invitation sent",
                  "Onboarding details emailed",
                ].map((s, i) => (
                  <g key={s}>
                    <Check x={25} y={51 + i * 27} />
                    <text x="42" y={55 + i * 27} fontSize="10" fill="#655d69">
                      {s}
                    </text>
                  </g>
                ))}
              </g>
            </>
          )}
          {project.cover === "screenly" && (
            <>
              <circle cx="275" cy="170" r="136" fill="none" stroke="#c7d6df" />
              <circle cx="275" cy="170" r="104" fill="none" stroke="#c7d6df" />
              <g transform="translate(48 49) rotate(-5 128 105)">
                <rect
                  width="256"
                  height="211"
                  rx="10"
                  fill="#f8fbfc"
                  stroke="#b9cbd7"
                />
                <path d="M0 34h256" stroke="#d3dfe5" />
                <circle cx="18" cy="17" r="3" fill="#6d8b9b" />
                <text x="29" y="21" fontSize="9" fill="#526c7b">
                  SCREENLY / LIVE CALL
                </text>
                <text x="18" y="62" fontSize="12" fill="#304b5b" fontWeight="bold">
                  Engineering interview
                </text>
                <rect x="18" y="79" width="220" height="60" rx="6" fill="#e8eff3" />
                <path
                  d="M30 109h196"
                  stroke="#c6d6df"
                  strokeWidth="1"
                />
                {[10, 18, 30, 17, 40, 26, 14, 34, 46, 23, 13, 32, 20, 10].map((h, i) => (
                  <path
                    key={i}
                    d={`M${37 + i * 14} ${109 - h / 2}v${h}`}
                    stroke="#6d8b9b"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                ))}
                <text x="18" y="163" fontSize="11" fill="#405e70">
                  Tell me how you scaled it.
                </text>
                <circle cx="24" cy="188" r="6" fill="#dceadd" />
                <text x="38" y="191" fontSize="9" fill="#627883">
                  Listening · 04:32
                </text>
              </g>
              <g transform="translate(253 143) rotate(4 128 86)">
                <rect
                  width="258"
                  height="176"
                  rx="10"
                  fill="#fffefa"
                  stroke="#b9cbd7"
                />
                <text x="18" y="29" fontSize="14" fill="#304b5b" fontWeight="bold">
                  Scorecard
                </text>
                <path d="M18 42h222" stroke="#d3dfe5" />
                {["Technical", "Projects", "Communication"].map((label, i) => (
                  <g key={label}>
                    <text x="18" y={64 + i * 26} fontSize="10" fill="#526c7b">
                      {label}
                    </text>
                    {Array.from({ length: 5 }, (_, j) => (
                      <rect
                        key={j}
                        x={138 + j * 20}
                        y={56 + i * 26}
                        width="15"
                        height="7"
                        rx="2"
                        fill={j < [4, 3, 4][i] ? "#6d8b9b" : "#e3ebef"}
                      />
                    ))}
                  </g>
                ))}
                <rect x="16" y="132" width="226" height="28" rx="4" fill="#edf2f4" />
                <text x="25" y="150" fontSize="9" fill="#526c7b">
                  “We split the queue by tenant.”
                </text>
              </g>
            </>
          )}
          {project.cover === "twiggy" && (
            <>
              <path
                d="M0 280 560 90M0 310 560 120M0 340 560 150"
                stroke="#dac3b1"
              />
              <circle cx="456" cy="72" r="90" fill="#e2c9b6" />
              <g transform="translate(44 48) rotate(-5 126 113)">
                <rect
                  width="252"
                  height="226"
                  rx="10"
                  fill="#fffaf1"
                  stroke="#cdb49e"
                />
                <text x="18" y="29" fontSize="12" fill="#634a39" fontWeight="bold">
                  On the menu
                </text>
                <text x="18" y="47" fontSize="9" fill="#826b59">
                  A little heat, plenty of choice.
                </text>
                <path d="M18 59h216" stroke="#e1d4c5" />
                {[
                  ["Chilli paneer", "₹240"],
                  ["Masala dosa", "₹160"],
                  ["Spicy rice bowl", "₹220"],
                ].map(([dish, price], i) => (
                  <g key={dish} transform={`translate(18 ${73 + i * 45})`}>
                    <rect width="29" height="29" rx="6" fill="#eedecb" />
                    <circle cx="14.5" cy="14.5" r="9" fill="#fff8e9" stroke="#d7bda3" />
                    <path d="m10 13 6-3 4 7-7 3Z" fill={["#aa7250", "#b59a62", "#81916b"][i]} />
                    <text x="40" y="18" fontSize="10" fill="#634a39">
                      {dish}
                    </text>
                    <text x="205" y="18" textAnchor="end" fontSize="10" fill="#826b59">
                      {price}
                    </text>
                    <path d="M0 36h216" stroke="#eee3d5" />
                  </g>
                ))}
              </g>
              <g transform="translate(284 148) rotate(4 126 79)">
                <rect
                  width="254"
                  height="158"
                  rx="10"
                  fill="#fffefa"
                  stroke="#cdb49e"
                />
                <text x="18" y="25" fontSize="11" fill="#634a39" fontWeight="bold">
                  Twiggy Genie
                </text>
                <rect x="16" y="39" width="222" height="30" rx="8" fill="#f0e2d6" />
                <text x="27" y="58" fontSize="10" fill="#634a39">
                  kuch teekha, 300 ke andar
                </text>
                <text x="18" y="91" fontSize="11" fill="#71634e">
                  3 dishes under ₹300
                </text>
                <rect x="18" y="109" width="132" height="30" rx="6" fill="#7b5c45" />
                <text x="84" y="128" textAnchor="middle" fontSize="10" fill="#fff8ec">
                  Confirm order
                </text>
              </g>
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
