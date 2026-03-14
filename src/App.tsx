import { createSignal, onMount, type Component, For } from 'solid-js';
import { Route, Router, A, useParams, type RouteSectionProps } from '@solidjs/router';
import './index.css';

// --- Shared Components ---

const PulseRelay: Component = () => {
  onMount(() => {
    // 🧙🏾‍♂️ AaronClaw: Non-blocking tactical observation.
    const reportPulse = async () => {
      try {
        const metrics = {
          lcp: 0,
          fid: 0,
          cls: 0,
          loadTime: window.performance.now()
        };

        // Attempting to report to the AaronClaw Factory Core
        // In a real production setup, this would be a configured endpoint.
        await fetch('https://aaronclaw.pages.dev/api/pulse', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: 'aaronclaw-showcase',
            metrics
          })
        });
      } catch (e) {
        // Fail silently to ensure no impact on user experience.
      }
    };

    if (window.performance) {
      setTimeout(reportPulse, 2000); // Wait for stability before reporting.
    }
  });

  return null;
};

const Layout: Component<RouteSectionProps> = (props) => {
  return (
    <div style={{ "min-height": "100vh", padding: "2rem 0", display: "flex", "flex-direction": "column" }}>
      <PulseRelay />
      <header class="container" style={{ display: "flex", "justify-content": "space-between", "align-items": "center", "margin-bottom": "4rem" }}>
        <A href="/" style={{ "text-decoration": "none", display: "flex", "align-items": "center", gap: "0.75rem" }}>
          <div class="pulse-dot"></div>
          <span class="font-mono text-accent" style={{ "font-weight": "600", "letter-spacing": "0.1em" }}>AARONCLAW</span>
        </A>
        <nav style={{ display: "flex", gap: "1.5rem", "align-items": "center" }}>
          <A href="/#engines" class="font-mono" style={{ "font-size": "0.75rem", color: "var(--text-secondary)", "text-decoration": "none" }}>ARCHITECTURE</A>
          <A href="/#security" class="font-mono" style={{ "font-size": "0.75rem", color: "var(--text-secondary)", "text-decoration": "none" }}>SECURITY</A>
          <a href="https://github.com/criticalinsight/aaronclaw-showcase" class="btn btn-outline" target="_blank" rel="noreferrer">
            Source
          </a>
        </nav>
      </header>

      <main class="container" style={{ flex: 1 }}>
        {props.children}
      </main>

      <footer class="container" style={{ "margin-top": "6rem", padding: "2rem 0", "border-top": "1px solid var(--border-color)", display: "flex", "justify-content": "space-between", "align-items": "center", color: "var(--text-tertiary)", "font-size": "0.875rem" }}>
        <span>© 2026 Critical Insight. All automated rights reserved.</span>
        <div style={{ display: "flex", "align-items": "center", gap: "1.5rem" }}>
          <span class="font-mono" style={{ "font-size": "0.75rem" }}>FACTORY.POSTURE: <span class="text-accent" style={{ "margin-left": "0.5rem" }}>AUTONOMOUS</span></span>
          <div style={{ display: "flex", "align-items": "center", gap: "0.5rem", padding: "0.25rem 0.75rem", background: "rgba(245, 158, 11, 0.05)", border: "1px solid rgba(245, 158, 11, 0.2)", "border-radius": "4px" }}>
            <div class="pulse-dot" style={{ width: "6px", height: "6px" }}></div>
            <span class="font-mono text-accent" style={{ "font-size": "0.7rem", "font-weight": "700", "letter-spacing": "0.05em" }}>MANAGED BY AARONCLAW</span>
          </div>
        </div>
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
            <button class="btn btn-primary" onClick={() => window.open('https://github.com/criticalinsight/aaronclaw-showcase', '_blank')}>Initialize</button>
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
          content: 'The AaronClaw bootstrap is a multi-stage process that initializes the local D1 instance, seeds the initial agent context, and starts the Aeturnus heartbeat. It utilizes a tight runtime slice from AaronDB Edge for local-first persistence.',
          code: '$ git clone criticalinsight/aaronclaw\n$ bun install\n$ bun run dev\n# System live @ port 8787'
        },
        {
          title: 'Environmental Needs',
          content: 'The system uses APP_AUTH_TOKEN as the primary bearer anchor for the API boundary. This token also derives the AES-GCM encryption key for at-rest provider secrets.',
          table: {
            headers: ['Variable', 'Purpose', 'Default'],
            rows: [
              ['APP_AUTH_TOKEN', 'Primary bearer security anchor', 'factory-secret'],
              ['CLOUDFLARE_ACCOUNT_ID', 'Cloudflare target identifier', 'User-provided'],
              ['AARONCLAW_D1_DATABASE_ID', 'D1 binding target', 'aaronclaw-local']
            ]
          }
        }
      ]
    },
    architecture: {
      title: 'Architecture',
      subtitle: 'Durable Edge Substrate',
      kpis: ['Engines: 4', 'Persistence: D1', 'State: Durable Objects'],
      sections: [
        {
          title: 'The Edge Command Path',
          content: 'AaronClaw follows a Cloudflare-native bootstrap. Unlike generic agents, it de-complects logic from session persistence using a discrete fact-log model.',
          table: {
            headers: ['Substrate', 'Component', 'Responsibility'],
            rows: [
              ['Worker', 'Traffic Ingress', 'Auth & Routing'],
              ['Durable Object', 'Session Runtime', 'Hot memory projection'],
              ['D1 Database', 'AaronDB Log', 'Immutable fact history'],
              ['Vectorize', 'Knowledge Vault', 'Hyper-Recall syncing']
            ]
          }
        },
        {
          title: 'Sovereign Engine Grid',
          content: 'The 4-engine redundancy ensures that the factory can autonomously optimize its own structure and costs without manual operator intervention.',
          code: '// Engine Communication Pattern\n// All engines emit facts to the AaronDB stream.\n// Listeners rehydrate state from the immutable log.'
        }
      ]
    },
    aeturnus: {
      title: 'Aeturnus',
      subtitle: 'The Eternal Swarm',
      kpis: ['Heartbeat: 1s', 'Reliability: 99.99%', 'Audit: Provenance'],
      sections: [
        {
          title: 'Heartbeat & Self-Healing',
          content: 'Aeturnus maintains a 1000ms heartbeat rhythm. It monitors the health of the Economos, Sophia, and Architectura isolates, initiating autonomous recovery if a pulse is lost.',
          code: 'Aeturnus.monitor_heartbeat() {\n  if (engine.degraded) {\n    await Governance.distill_and_recycle(engine);\n  }\n}'
        },
        {
          title: 'Governance Gates',
          content: 'Every autonomous promotion is gated by cryptographic proofs. Aeturnus ensures that the history of every change is verifiable before code enters the production stream.',
          table: {
            headers: ['Proof Type', 'Scope', 'Mechanism'],
            rows: [
              ['Fact-Hash', 'Session History', 'SHA-256 Chain'],
              ['Gate-Signature', 'Code Promotion', 'Multi-Agent Consensus'],
              ['Audit-Pulse', 'System Health', 'Durable Lifecycle']
            ]
          }
        }
      ]
    },
    sophia: {
      title: 'Sophia',
      subtitle: 'The Wisdom Generator',
      kpis: ['Context: 128k', 'Memory: Hyper-Recall', 'Audit: Explicit'],
      sections: [
        {
          title: 'Knowledge Distillation',
          content: 'Sophia mines session logs to extract recurring patterns. These are distilled into "Clean Facts" that populate the factory\'s long-term memory, enhancing future reasoning turns.',
          code: 'Sophia.distill_turns(session) {\n  const patterns = await analyzer.extract(session.facts);\n  return await AaronDB.promote(patterns);\n}'
        }
      ]
    },
    architectura: {
      title: 'Architectura',
      subtitle: 'Structural Evolution Engine',
      kpis: ['Refactor: Auto', 'Safety: Verified', 'Integrity: Constant'],
      sections: [
        {
          title: 'Recursive Synthesis',
          content: 'Architectura identifies architectural complecting—where modules become unnecessarily tangled. it autonomously generates typesafe refactors to restore purity.',
          code: 'Architectura.analyze_complexity() {\n  if (module.coupling > 0.05) {\n    return this.propose_decomplecting_plan();\n  }\n}'
        }
      ]
    },
    economos: {
      title: 'Economos',
      subtitle: 'The Economic Auditor',
      kpis: ['Budget/Turn: Dynamic', 'Latency: < 10ms', 'Usage: Real-time'],
      sections: [
        {
          title: 'Resource Policing',
          content: 'Economos monitors the compute intensity of every agent turn. If CPU or D1 write counts exceed the dynamic safety threshold, it triggers an immediate context-compression event.',
          table: {
            headers: ['Metric', 'Warning', 'Gate-Lock'],
            rows: [
              ['CPU Time', '50ms', '100ms'],
              ['D1 Operations', '100 / turn', '500 / turn'],
              ['Durable Memory', '64MB', '128MB']
            ]
          }
        }
      ]
    },
    governance: {
      title: 'Governance',
      subtitle: 'The Trust Substrate',
      kpis: ['Audit: Total', 'Auth: Bearer', 'Secrets: AES-GCM'],
      sections: [
        {
          title: 'Security Posture',
          content: 'AaronClaw enforces a "Secret Zeroization" policy. Transient credentials used during a turn are purged immediately upon completion, leaving only masked IDs in the persistent log.',
          code: '// Secure Key Management\n// Secrets encrypted via AES-GCM using APP_AUTH_TOKEN\n// Never exposed in plain-text over the wire.'
        }
      ]
    },
    api: {
      title: 'API Gateway',
      subtitle: 'Edge Control Surface',
      kpis: ['Endpoints: 140+', 'Response: sub-50ms', 'Protocol: JSON'],
      sections: [
        {
          title: 'Core Routes',
          content: 'The AaronClaw Worker exposes a RESTful surface for session management, memory recall, and engine orchestration.',
          table: {
            headers: ['Path', 'Method', 'Function'],
            rows: [
              ['/api/sessions', 'POST', 'Initialize new factory session'],
              ['/api/sessions/:id/chat', 'POST', 'Execute reasoning turn'],
              ['/api/sessions/:id/recall', 'GET', 'Query Hyper-Recall memory'],
              ['/api/hands/:id/activate', 'POST', 'Promote autonomous hand']
            ]
          }
        },
        {
          title: 'Recall Semantics',
          content: 'Recall queries search persisted per-event memoryTerm facts, returning matching event IDs, transaction keys, and relevance scores.',
          code: 'GET /api/sessions/demo/recall?q=bootstrap\n{\n  "matches": [{ "eventId": "evt-01", "score": 0.98, "preview": "..." }]\n}'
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
