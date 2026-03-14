import { createSignal, onMount, type Component, For } from 'solid-js';
import { Route, Router, A, useParams, type RouteSectionProps } from '@solidjs/router';
import './index.css';

// --- Shared Components ---

const Layout: Component<RouteSectionProps> = (props) => {
  return (
    <div style={{ "min-height": "100vh", padding: "2rem 0", display: "flex", "flex-direction": "column" }}>
      <header class="container" style={{ display: "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "4rem" }}>
        <A href="/" style={{ "text-decoration": "none", display: "flex", "align-items": "center", gap: "0.75rem" }}>
          <div class="pulse-dot"></div>
          <span class="font-mono text-accent" style={{ "font-weight": "600", "letter-spacing": "0.1em" }}>AARONCLAW</span>
        </A>
        <nav style={{ display: "flex", gap: "1.5rem", "align-items": "center" }}>
          <A href="/#architecture" class="font-mono" style={{ "font-size": "0.75rem", color: "var(--text-secondary)", "text-decoration": "none" }}>ARCHITECTURE</A>
          <A href="/#security" class="font-mono" style={{ "font-size": "0.75rem", color: "var(--text-secondary)", "text-decoration": "none" }}>SECURITY</A>
          <a href="https://github.com" class="btn btn-outline" target="_blank" rel="noreferrer">
            Source
          </a>
        </nav>
      </header>

      <main class="container" style={{ flex: 1 }}>
        {props.children}
      </main>

      <footer class="container" style={{ "margin-top": "6rem", padding: "2rem 0", "border-top": "1px solid var(--border-color)", display: "flex", "justify-content": "space-between", color: "var(--text-tertiary)", "font-size": "0.875rem" }}>
        <span>© 2026 Critical Insight. All automated rights reserved.</span>
        <span class="font-mono">FACTORY.POSTURE: <span class="text-accent" style={{ "margin-left": "0.5rem" }}>AUTONOMOUS</span></span>
      </footer>
    </div>
  );
};

// --- Page Components ---

const Home: Component = () => {
  const [mounted, setMounted] = createSignal(false);
  onMount(() => setTimeout(() => setMounted(true), 100));

  const engines = [
    { name: 'Aeturnus', role: 'Governance & Life Cycle', desc: 'Manages the factory heartbeat and autonomous hand lifetimes. Ensures system-wide stability and graceful degradation.' },
    { name: 'Architectura', role: 'Structural Synthesis', desc: 'Autonomously proposes and verifies architectural modifications. Maintains the hierarchy of de-complected modules.' },
    { name: 'Sophia', role: 'Wisdom & Reasoning', desc: 'The orchestrator for complex multi-agent reasoning chains. Refines agent turn-taking and context distillation.' },
    { name: 'Economos', role: 'Resource Optimization', desc: 'Monitors compute intensity and D1/Durable Object overhead. Real-time cost-benefit analysis of agent actions.' }
  ];

  const securityFeatures = [
    { title: 'Governance Gates', desc: 'Multi-phase manual and automated approval loops for any autonomous code promotion.' },
    { title: 'Immutable Audit Trail', desc: 'Every agent turn, hand activation, and modification is logged as an immutable fact in AaronDB.' },
    { title: 'Durable Isolation', desc: 'Stateful seams via Cloudflare Durable Objects ensure strict boundary enforcement between agent contexts.' },
    { title: 'Secret Zeroization', desc: 'Automated pruning of transient credentials and sensitive session artifacts after turn completion.' }
  ];

  const edgeAdvantage = [
    { title: 'Zero Cold Starts', desc: 'Native V8 isolates on Cloudflare Workers ensure sub-millisecond responsiveness for agent turns.' },
    { title: 'Local-First Persistence', desc: 'D1 and Durable Objects bring data to the compute edge, eliminating regional latency bottlenecks.' },
    { title: 'Global Orchestration', desc: 'One deployment, 300+ locations. Your factory runs everywhere your users are, instantly.' }
  ];

  const docLinks = [
    { id: 'setup', title: 'Quick Start', desc: 'Spawn your factory core in under 2 minutes.' },
    { id: 'architecture', title: 'Architecture', desc: 'The 14-phase bootstrap and subsystem overview.' },
    { id: 'hands', title: 'Hands System', desc: 'Activate and configure autonomous capability packages.' },
    { id: 'api', title: 'API Reference', desc: '140+ endpoints for session, memory, and model control.' }
  ];

  return (
    <>
      <section style={{ "max-width": "800px", "margin-bottom": "12rem", "margin-top": "4rem" }}>
        <div style={{ opacity: mounted() ? 1 : 0, transition: "opacity 0.8s ease" }}>
          <div class="font-mono text-accent" style={{ "margin-bottom": "1rem", "font-size": "0.75rem", "letter-spacing": "0.3em" }}>
            AARONCLAW // SYSTEM ACTIVATED
          </div>
          <h1 style={{ "font-size": "clamp(3rem, 8vw, 5rem)", "margin-bottom": "1.5rem", "line-height": "0.9", "letter-spacing": "-0.05em" }}>
            A Cloudflare-native OpenClaw. <br/><span class="text-accent">Done Right.</span>
          </h1>
          <p class="font-mono" style={{ "font-size": "1.1rem", color: "var(--text-tertiary)", "margin-bottom": "3rem", "line-height": "1.4" }}>
            AaronClaw is a Cloudflare-Native OpenClaw alternative. <br/>
            Built for creating Cloudflare native apps autonomously while still doing basic OpenClaw tasks.
          </p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <button class="btn btn-primary" onClick={() => window.open('https://github.com', '_blank')}>Initialize</button>
            <A href="/docs/architecture" class="btn btn-outline" style={{ "text-decoration": "none" }}>Architecture</A>
          </div>
        </div>
      </section>

      {/* Engine Showcase */}
      <section id="engines" style={{ "margin-bottom": "10rem" }}>
        <h2 class="font-mono text-accent" style={{ "font-size": "0.875rem", "margin-bottom": "3rem", "letter-spacing": "0.2em", "text-transform": "uppercase" }}>
          // Autonomous Core Engines
        </h2>
        <div style={{ display: "grid", "grid-template-columns": "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
          <For each={engines}>
            {(engine) => (
              <A href={`/docs/${engine.name.toLowerCase()}`} class="panel" style={{ "text-decoration": "none", color: "inherit", display: "block" }}>
                <div class="font-mono text-accent" style={{ "font-size": "0.75rem", "margin-bottom": "1rem" }}>{engine.role}</div>
                <h3 style={{ "font-size": "1.5rem", "margin-bottom": "1rem" }}>{engine.name}</h3>
                <p style={{ color: "var(--text-secondary)", "font-size": "0.9375rem" }}>{engine.desc}</p>
              </A>
            )}
          </For>
        </div>
      </section>

      {/* Security & Governance */}
      <section id="security" style={{ "margin-bottom": "10rem" }}>
        <div style={{ display: "grid", "grid-template-columns": "repeat(auto-fit, minmax(400px, 1fr))", gap: "4rem", "align-items": "center" }}>
          <div>
            <h2 class="font-mono text-accent" style={{ "font-size": "0.875rem", "margin-bottom": "1.5rem", "letter-spacing": "0.2em", "text-transform": "uppercase" }}>
              [ Security & Governance ]
            </h2>
            <h3 style={{ "font-size": "2.5rem", "margin-bottom": "2rem" }}>Trust, through Immutability.</h3>
            <p style={{ color: "var(--text-secondary)", "font-size": "1.125rem", "margin-bottom": "2rem" }}>
              AaronClaw isn't just an agent runner; it's a governed software factory. Every modification is proposed, verified, and logged before it enters the production stream.
            </p>
          </div>
          <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "1.5rem" }}>
            <For each={securityFeatures}>
              {(feature) => (
                <A href="/docs/governance" class="panel" style={{ padding: "1.5rem", "text-decoration": "none", color: "inherit", display: "block" }}>
                  <div style={{ "font-weight": "600", "margin-bottom": "0.5rem" }}>{feature.title}</div>
                  <div style={{ "font-size": "0.875rem", color: "var(--text-tertiary)" }}>{feature.desc}</div>
                </A>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Gap Analysis Section */}
      <section style={{ "margin-bottom": "10rem" }}>
        <h2 class="font-mono text-accent" style={{ "font-size": "0.875rem", "margin-bottom": "3rem", "letter-spacing": "0.2em", "text-transform": "uppercase" }}>
          // Competitive Gap Analysis (Advanced)
        </h2>
        
        <div style={{ display: "flex", "flex-direction": "column", gap: "1rem" }}>
          <For each={[
            { 
              competitor: 'OpenClaw', 
              strength: 'Infrastructure Hub', 
              metrics: [
                ['Orchestration', 'Gateway (Node.js)', 'Factory (Rust/WASM)'],
                ['State', 'Mutable Session', 'Immutable Turns'],
                ['Persistence', 'Local Markdown', 'Durable Edge (AaronDB)'],
                ['Autonomy', 'Reactive/Assistive', 'Recursive/Goal-driven'],
                ['Scaling', 'Mac mini/VPS', 'Infinite Edge Isolates'],
                ['Governance', 'Implicit/Manual', 'Explicit Gates']
              ]
            },
            { 
              competitor: 'OpenFang', 
              strength: 'Proactive Hands', 
              metrics: [
                ['Orchestration', 'Job Schedules', 'Recursive Reasoning'],
                ['State', 'WASM Sandbox', 'Durable Object Seams'],
                ['Persistence', 'SQLite Local', 'Global D1 Sync'],
                ['Autonomy', 'Pre-built Hands', 'Autonomous Synthesis'],
                ['Scaling', 'Single-Binary', 'Mesh-Orchestrated'],
                ['Governance', '16 Labeled Layers', 'Provable Turn Audit']
              ]
            },
            { 
              competitor: 'Hermes', 
              strength: 'Learning Loop', 
              metrics: [
                ['Orchestration', 'CLI-Centric', 'Protocol-Centric'],
                ['State', 'Persistent memory', 'Distilled Facts'],
                ['Persistence', 'SQLite/RAG', 'Native Edge Substrate'],
                ['Autonomy', 'Skill learning', 'Structural evolution'],
                ['Scaling', 'Single instance', 'Multi-region mesh'],
                ['Governance', 'User-defined', 'Factory-enforced']
              ]
            },
            { 
              competitor: 'MoltWorker', 
              strength: 'Edge-Hosted Claw', 
              metrics: [
                ['Orchestration', 'Sandbox/Worker', 'Substrate/Worker'],
                ['State', 'Node.js Cluster', 'V8 Global Runtime'],
                ['Persistence', 'CF R2 (Latency)', 'CF Durable (Sub-ms)'],
                ['Autonomy', 'Workflow-bound', 'Evolution-bound'],
                ['Scaling', 'Containerized', 'Native Serverless'],
                ['Governance', 'Zero Trust Proxy', 'Deep Protocol Auth']
              ]
            }
          ]}>
            {(item) => {
              const [open, setOpen] = createSignal(false);
              return (
                <div class="panel" style={{ padding: "0" }}>
                  <button 
                    onClick={() => setOpen(!open())}
                    style={{ 
                      width: "100%", 
                      background: "none", 
                      border: "none", 
                      color: "inherit", 
                      padding: "1.5rem 2rem", 
                      display: "flex", 
                      "justify-content": "space-between", 
                      "align-items": "center",
                      cursor: "pointer",
                      "text-align": "left"
                    }}
                  >
                    <div style={{ display: "flex", "align-items": "center", gap: "2rem" }}>
                      <span class="font-mono" style={{ "font-weight": "700", "font-size": "1.1rem", "min-width": "160px" }}>{item.competitor}</span>
                      <span style={{ "font-size": "0.875rem", color: "var(--text-tertiary)" }}>{item.strength}</span>
                    </div>
                    <span class="text-accent" style={{ 
                      transform: open() ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                      "font-size": "1.2rem"
                    }}>↓</span>
                  </button>
                  
                  <div style={{ 
                    display: open() ? "block" : "none",
                    padding: "0 2rem 2rem 2rem",
                    "border-top": "1px solid rgba(255,255,255,0.05)"
                  }}>
                    <table style={{ width: "100%", "border-collapse": "collapse", "margin-top": "1.5rem" }}>
                      <thead>
                        <tr style={{ "border-bottom": "1px solid var(--border-color)", opacity: 0.6 }}>
                          <th class="font-mono" style={{ "text-align": "left", padding: "0.75rem", "font-size": "0.7rem" }}>DIMENSION</th>
                          <th class="font-mono" style={{ "text-align": "left", padding: "0.75rem", "font-size": "0.7rem" }}>COMPETITOR</th>
                          <th class="font-mono" style={{ "text-align": "left", padding: "0.75rem", "font-size": "0.7rem" }}>AARONCLAW ADVANTAGE</th>
                        </tr>
                      </thead>
                      <tbody>
                        <For each={item.metrics}>
                          {(row) => (
                            <tr style={{ "border-bottom": "1px solid rgba(255,255,255,0.03)" }}>
                              <td class="font-mono" style={{ padding: "0.75rem", "font-size": "0.75rem", "font-weight": "600" }}>{row[0]}</td>
                              <td style={{ padding: "0.75rem", "font-size": "0.875rem", color: "var(--text-tertiary)" }}>{row[1]}</td>
                              <td style={{ padding: "0.75rem", "font-size": "0.875rem", "font-weight": "500" }}>{row[2]}</td>
                            </tr>
                          )}
                        </For>
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </section>

      {/* Edge Advantage */}
      <section style={{ "margin-bottom": "10rem" }}>
        <div class="panel" style={{ padding: "4rem", "background": "linear-gradient(135deg, rgba(255,255,255,0.03), transparent)" }}>
          <h2 class="font-mono text-accent" style={{ "font-size": "0.875rem", "margin-bottom": "2rem", "letter-spacing": "0.2em" }}>SYSTEM BENCHMARKS</h2>
          <div style={{ display: "grid", "grid-template-columns": "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem" }}>
            <For each={edgeAdvantage}>
              {(bench) => (
                <div>
                  <h3 style={{ "font-size": "1.25rem", "margin-bottom": "1rem" }}>{bench.title}</h3>
                  <p style={{ color: "var(--text-secondary)" }}>{bench.desc}</p>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* Documentation hub */}
      <section style={{ "margin-bottom": "10rem" }}>
        <h2 class="font-mono text-accent" style={{ "font-size": "0.875rem", "margin-bottom": "3rem", "letter-spacing": "0.2em", "text-transform": "uppercase" }}>
          // Documentation & Resources
        </h2>
        <div style={{ display: "grid", "grid-template-columns": "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
          <For each={docLinks}>
            {(link) => (
              <A href={`/docs/${link.id}`} class="panel" style={{ "text-decoration": "none", color: "inherit", display: "block" }}>
                <div style={{ display: "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "1rem" }}>
                  <h3 style={{ "font-size": "1.125rem" }}>{link.title}</h3>
                  <span class="text-accent">→</span>
                </div>
                <p style={{ "font-size": "0.875rem", color: "var(--text-secondary)" }}>{link.desc}</p>
              </A>
            )}
          </For>
        </div>
      </section>

      <section style={{ "text-align": "center", padding: "6rem 0" }}>
        <h2 style={{ "font-size": "3rem", "margin-bottom": "2rem" }}>Ready to automate?</h2>
        <div style={{ display: "flex", gap: "1.5rem", "justify-content": "center" }}>
          <button class="btn btn-primary" style={{ padding: "1.25rem 2.5rem" }}>Start Building</button>
          <button class="btn btn-outline" style={{ padding: "1.25rem 2.5rem" }}>Knowledge Base</button>
        </div>
      </section>
    </>
  );
};

const DocPage: Component = () => {
  const params = useParams();
  
  interface DocSection {
    title: string;
    content: string;
    code?: string;
    table?: { headers: string[], rows: string[][] };
  }

  const docs: Record<string, { title: string, subtitle: string, kpis: string[], sections: DocSection[] }> = {
    setup: {
      title: 'Local Setup',
      subtitle: 'Zero to Factory Core in < 120s',
      kpis: ['Installs: 3s', 'Provision: 15s', 'D1 Up: 5ms'],
      sections: [
        {
          title: 'Bootstrap Commands',
          content: 'The AaronClaw bootstrap is a multi-stage process that initializes the local D1 instance, seeds the initial agent context, and starts the Aeturnus heartbeat.',
          code: '$ bunx aaronclaw init\n$ bunx aaronclaw up --local\n# System live @ port 8080'
        },
        {
          title: 'Environmental Needs',
          content: 'Ensure these variables are present in your .env.local file. The system uses these to anchor the initial Durable Object identities.',
          table: {
            headers: ['Variable', 'Purpose', 'Default'],
            rows: [
              ['FACTORY_ID', 'Unique factory segment hash', 'dev-01'],
              ['OVERSIGHT_KEY', 'Primary governance anchor', 'generate_id()'],
              ['D1_DATABASE_ID', 'Cloudflare D1 binding', 'factory_db']
            ]
          }
        }
      ]
    },
    architecture: {
      title: 'Architecture',
      subtitle: '14-Crate De-complected Hierarchy',
      kpis: ['Crates: 14', 'Type Safety: 100%', 'Coupling: < 5%'],
      sections: [
        {
          title: 'The 14-Phase Bootstrap',
          content: 'AaronClaw initializes through a strict hierarchy to ensure state provenance. No engine can start before its dependencies are verified by the Governance anchor.',
          table: {
            headers: ['Phase', 'Component', 'Responsibility'],
            rows: [
              ['00', 'Core Persistence', 'D1 & KV Seeding'],
              ['01', 'Aeturnus', 'Heartbeat initialization'],
              ['02-05', 'Agent Grid', 'Sophia & Hand allocation'],
              ['10-13', 'Network Mesh', 'Warp/gRPC routing'],
              ['14', 'Evolution', 'Architectura engagement']
            ]
          }
        },
        {
          title: 'Engine Relationships',
          content: 'Engines communicate via the Sovereign Protocol, ensuring that no engine has direct mutable access to another\'s memory space.',
          code: '// Engine Communication Pattern\n// No: Sophia.direct_mutate(Economos)\n// Yes: Sophia.emit_fact(ResourceRequest)'
        }
      ]
    },
    aeturnus: {
      title: 'Aeturnus',
      subtitle: 'Life Cycle & Governance',
      kpis: ['SLI: 99.99%', 'Latency: < 1ms', 'Safety: Total'],
      sections: [
        {
          title: 'Heartbeat Logic',
          content: 'Aeturnus maintains a 1000ms heartbeat rhythm. If an agent fails to check-in, Aeturnus initiates a recursive distillation of its last known state before recycling the isolate.',
          code: 'Aeturnus.monitor_heartbeat() {\n  if (agent.timed_out) {\n    await Governance.distill_and_recycle(agent);\n  }\n}'
        },
        {
          title: 'Governance Anchors',
          content: 'Every autonomous decision is anchored to a cryptographic proof managed by Aeturnus. This ensures that the history of the factory is immutable and verifiable.',
          table: {
            headers: ['Proof Type', 'Storage', 'Verification'],
            rows: [
              ['Action Hash', 'AaronDB', 'Daily Audit'],
              ['State Root', 'Cloudflare KV', 'Per-Turn'],
              ['Auth Signature', 'Durable Objects', 'Immediate']
            ]
          }
        }
      ]
    },
    sophia: {
      title: 'Sophia',
      subtitle: 'Wisdom & Reasoning Grid',
      kpis: ['Context: 128k', 'Distill: Layered', 'Agents: 10+'],
      sections: [
        {
          title: 'Reasoning Turns',
          content: 'Sophia manages the "Reasoning Surface". Agents take turns interacting with the surface, and Sophia distills their outputs into "Clean Facts" for the collective memory.',
          code: 'Sophia.turn_manager {\n  active: Agent_A,\n  queue: [Agent_B, Agent_C],\n  surface: SharedMemoryBuffer\n}'
        }
      ]
    },
    economos: {
      title: 'Economos',
      subtitle: 'Edge Resource Guard',
      kpis: ['Budget/Turn: $0.05', 'D1 Limit: 10GB', 'DO Lifespan: 1h'],
      sections: [
        {
          title: 'Budget Enforcer',
          content: 'Economos monitors usage across all Cloudflare endpoints. If an agent exceeds its assigned compute intensity, Economos triggers an immediate context-compression cycle.',
          table: {
            headers: ['Resource', 'Soft Limit', 'Hard Cap'],
            rows: [
              ['CPU Time', '50ms', '100ms'],
              ['D1 Writes', '100 ops', '500 ops'],
              ['Memory', '64MB', '128MB']
            ]
          }
        }
      ]
    }
  };

  const doc = () => {
    const id = params.id;
    if (!id) return { title: 'Not Found', subtitle: 'Error', kpis: [], sections: [] };
    return docs[id] || { title: 'Not Found', subtitle: 'Error', kpis: [], sections: [] };
  };

  return (
    <div class="animate-fade-y">
      <A href="/" style={{ "font-size": "0.75rem", color: "var(--accent-primary)", "text-decoration": "none", "margin-bottom": "2rem", display: "inline-block", "font-weight": "600", "letter-spacing": "0.05em" }}>← RETURN TO CORE</A>
      
      <div class="panel" style={{ padding: "4rem" }}>
        {/* Header Section */}
        <div style={{ "margin-bottom": "4rem", "border-bottom": "1px solid var(--border-color)", "padding-bottom": "3rem" }}>
          <div style={{ display: "flex", "justify-content": "space-between", "align-items": "flex-end" }}>
            <div>
              <div class="font-mono text-accent" style={{ "font-size": "0.75rem", "margin-bottom": "1rem", "letter-spacing": "0.2em" }}>SYSTEM // {params.id?.toUpperCase()}</div>
              <h1 style={{ "line-height": "0.9", "margin-bottom": "1.5rem" }}>{doc().title}</h1>
              <div class="font-mono" style={{ color: "var(--text-tertiary)", "font-size": "1.2rem" }}>{doc().subtitle}</div>
            </div>
            <div style={{ display: "flex", gap: "3rem" }}>
              <For each={doc().kpis}>
                {(kpi) => (
                  <div style={{ "text-align": "right" }}>
                    <div class="font-mono text-accent" style={{ "font-size": "0.65rem", "margin-bottom": "0.5rem", opacity: 0.8 }}>{kpi.split(': ')[0]}</div>
                    <div style={{ "font-size": "1.25rem", "font-weight": "700", "letter-spacing": "-0.02em" }}>{kpi.split(': ')[1]}</div>
                  </div>
                )}
              </For>
            </div>
          </div>
        </div>

        {/* Dynamic Sections */}
        <div style={{ display: "flex", "flex-direction": "column", gap: "5rem" }}>
          <For each={doc().sections}>
            {(section) => (
              <div style={{ display: "grid", "grid-template-columns": "300px 1fr", gap: "4rem" }}>
                <div>
                  <h3 class="font-mono text-accent" style={{ "font-size": "0.75rem", "margin-bottom": "1rem", "letter-spacing": "0.1em", "border-left": "2px solid var(--accent-primary)", "padding-left": "1rem" }}>{section.title.toUpperCase()}</h3>
                </div>
                <div>
                  <div style={{ color: "var(--text-secondary)", "font-size": "1.125rem", "line-height": "1.8", "margin-bottom": section.table || section.code ? "2.5rem" : "0" }}>
                    {section.content}
                  </div>
                  
                  {section.table && (
                    <div style={{ "margin-top": "2rem" }}>
                      <table style={{ width: "100%", "border-collapse": "collapse", "font-size": "0.875rem" }}>
                        <thead>
                          <tr style={{ "border-bottom": "1px solid var(--border-color)" }}>
                            <For each={section.table.headers}>
                              {(header) => <th style={{ padding: "1rem", "text-align": "left", "color": "var(--text-tertiary)", "font-weight": "400" }} class="font-mono">{header}</th>}
                            </For>
                          </tr>
                        </thead>
                        <tbody>
                          <For each={section.table.rows}>
                            {(row) => (
                              <tr style={{ "border-bottom": "1px solid rgba(255,255,255,0.03)" }}>
                                <For each={row}>
                                  {(cell) => <td style={{ padding: "1rem", color: "var(--text-secondary)" }}>{cell}</td>}
                                </For>
                              </tr>
                            )}
                          </For>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.code && (
                    <div style={{ "margin-top": "2rem", padding: "2rem", "background": "rgba(0,0,0,0.3)", border: "1px solid var(--border-color)", "position": "relative" }}>
                      <div style={{ "position": "absolute", top: "0.5rem", right: "1rem", "font-size": "0.6rem", color: "var(--text-tertiary)" }} class="font-mono">SRC // {params.id}</div>
                      <pre class="font-mono" style={{ color: "var(--accent-primary)", "font-size": "0.9rem", "line-height": "1.6", "white-space": "pre-wrap" }}>
                        {section.code}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </div>
  );
};

const App: Component = () => {
  return (
    <Router root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/docs/:id" component={DocPage} />
    </Router>
  );
};

export default App;
