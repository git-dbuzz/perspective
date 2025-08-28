import React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";

// ---- Shared UI ----
const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-5 ${className}`}>{children}</div>
);

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const base =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition shadow";
  const styles =
    variant === "primary"
      ? "bg-purple-600 text-white hover:bg-purple-700"
      : variant === "ghost"
      ? "border border-white/80 text-white hover:bg-white hover:text-purple-600"
      : "bg-white text-purple-600 hover:bg-gray-100";
  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
};

// ---- Navbar ----
function Navbar() {
  const linkBase = "text-sm font-medium text-gray-700 hover:text-purple-600 transition";
  const active = ({ isActive }) => `${linkBase} ${isActive ? "text-purple-700" : ""}`;
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-white/75 backdrop-blur-md border-b border-gray-200">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold text-purple-600">Perspective</Link>
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/product" className={active}>Product</NavLink>
          <NavLink to="/use-cases" className={active}>Use Cases</NavLink>
          <NavLink to="/templates" className={active}>Templates</NavLink>
          <NavLink to="/pricing" className={active}>Pricing</NavLink>
        </div>
        <div className="flex items-center gap-4">
          <NavLink to="/login" className="hidden md:inline text-gray-600 hover:text-purple-600">Login</NavLink>
          <Link to="/signup"><Button>Try for free</Button></Link>
        </div>
      </Container>
    </nav>
  );
}

// ---- Hero ----
function Hero() {
  return (
    <header className="pt-28 md:pt-36 pb-20 bg-gradient-to-r from-indigo-600 to-purple-500
 text-white">
      <Container className="text-center text-5xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Build mobile‑first funnels that convert
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-6 text-lg md:text-xl max-w-2xl mx-auto opacity-95"
        >
          Launch interactive, high‑converting funnels in minutes — no code required.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link to="/signup"><Button variant="light">Create free funnel</Button></Link>
          <Link to="/demo"><Button variant="ghost">Watch demo</Button></Link>
        </motion.div>
        <div className="mt-8 flex justify-center items-center gap-6 text-sm/6 opacity-90">
          <span>⭐ 4.9 rating</span><span>•</span><span>1k+ community</span><span>•</span><span>App rating 4.8</span>
        </div>
      </Container>
    </header>
  );
}

// ---- Logos ----
function Logos() {
  const src = (w=120,h=40)=>`https://placehold.co/${w}x${h}/EEE/AAA?text=Logo`;
  return (
    <section className="bg-gray-50 py-10">
      <Container className="flex flex-wrap items-center justify-center gap-12 opacity-80">
        <img src={src()} alt="Client logo" />
        <img src={src()} alt="Client logo" />
        <img src={src()} alt="Client logo" />
        <img src={src()} alt="Client logo" />
      </Container>
    </section>
  );
}

// ---- Features ----
function Features() {
  const items = [
    { t: "Funnel Builder", d: "Design mobile‑first funnels with drag & drop." },
    { t: "Metrics", d: "Track conversions and optimize with analytics." },
    { t: "Contacts", d: "Capture, qualify, and manage leads in one place." },
    { t: "Integrations", d: "Connect your stack via native and webhook integrations." },
  ];
  return (
    <section className="py-20">
      <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((x, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-2xl bg-white p-8 shadow-lg hover:shadow-xl transition"
          >
            <h3 className="text-lg font-semibold text-purple-600 mb-2">{x.t}</h3>
            <p className="text-gray-600">{x.d}</p>
          </motion.div>
        ))}
      </Container>
    </section>
  );
}

// ---- Video Section ----
function VideoSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">See it in action</h2>
            <p className="text-gray-600 mb-6">Autoplaying, muted video with controls — replace the source with your own demo file or URL (MP4/WebM/HLS). The container keeps a 16:9 ratio.</p>
            <div className="flex gap-3">
              <Link to="/signup"><Button>Start free</Button></Link>
              <Link to="/pricing"><Button variant="light">View pricing</Button></Link>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black"
          >
            <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
              <video
                className="absolute inset-0 h-full w-full"
                src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                poster="https://placehold.co/1280x720/000/fff?text=Video+Demo"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

// ---- Pages ----
const Home = () => (
  <main>
    <Hero />
    <Logos />
    <Features />
    <VideoSection />
  </main>
);

const Product = () => (
  <main className="pt-28">
    <Container>
      <h1 className="text-4xl font-extrabold mb-6">Product</h1>
      <p className="text-gray-600 mb-8">Break down your product features here with sections, screenshots, and highlights.</p>
      <Features />
      <VideoSection />
    </Container>
  </main>
);

const UseCases = () => (
  <main className="pt-28">
    <Container>
      <h1 className="text-4xl font-extrabold mb-6">Use Cases</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {["Lead Gen", "Hiring", "Surveys", "Onboarding", "Feedback", "Upsell"].map((t) => (
          <div key={t} className="rounded-2xl bg-white p-6 shadow">
            <h3 className="font-semibold mb-2">{t}</h3>
            <p className="text-gray-600">Describe how your funnel solves this use case.</p>
          </div>
        ))}
      </div>
    </Container>
  </main>
);

const Templates = () => (
  <main className="pt-28">
    <Container>
      <h1 className="text-4xl font-extrabold mb-6">Templates</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden bg-white shadow group">
            <img src={`https://placehold.co/600x360?text=Template+${i + 1}`} alt={`Template ${i + 1}`} className="w-full h-auto group-hover:opacity-90 transition" />
            <div className="p-4">
              <h3 className="font-semibold">Template {i + 1}</h3>
              <p className="text-sm text-gray-600">Short description of this funnel.</p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  </main>
);

const Pricing = () => (
  <main className="pt-28">
    <Container>
      <h1 className="text-4xl font-extrabold mb-6">Pricing</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {[{t:"Starter",p:"$0"},{t:"Pro",p:"$39"},{t:"Business",p:"$99"}].map((x)=> (
          <div key={x.t} className="rounded-2xl bg-white p-8 shadow">
            <h3 className="text-lg font-semibold mb-2">{x.t}</h3>
            <div className="text-4xl font-extrabold mb-4">{x.p}<span className="text-lg font-medium text-gray-500">/mo</span></div>
            <ul className="space-y-2 text-gray-600 mb-6">
              <li>✔ Feature one</li>
              <li>✔ Feature two</li>
              <li>✔ Feature three</li>
            </ul>
            <Button className="w-full">Choose {x.t}</Button>
          </div>
        ))}
      </div>
    </Container>
  </main>
);

const Login = () => (
  <main className="pt-28">
    <Container className="max-w-md">
      <h1 className="text-3xl font-extrabold mb-6">Login</h1>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full rounded-lg border px-4 py-2" />
        <input type="password" placeholder="Password" className="w-full rounded-lg border px-4 py-2" />
        <Button className="w-full">Sign in</Button>
      </form>
    </Container>
  </main>
);

const Demo = () => (
  <main className="pt-28">
    <Container>
      <h1 className="text-4xl font-extrabold mb-6">Product Demo</h1>
      <VideoSection />
    </Container>
  </main>
);

const Footer = () => (
  <footer className="mt-20 bg-gray-950 text-gray-300">
    <Container className="py-14 grid gap-10 md:grid-cols-3">
      <div>
        <h3 className="text-white font-bold text-lg mb-3">Perspective</h3>
        <p className="text-gray-400">Mobile‑first funnels to grow your business.</p>
      </div>
      <div>
        <h3 className="text-white font-bold text-lg mb-3">Quick Links</h3>
        <ul className="space-y-2">
          <li><Link to="/product" className="hover:text-white">Product</Link></li>
          <li><Link to="/use-cases" className="hover:text-white">Use Cases</Link></li>
          <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="text-white font-bold text-lg mb-3">Get Started</h3>
        <Link to="/signup"><Button>Try for free</Button></Link>
      </div>
    </Container>
    <div className="py-6 border-t border-white/10 text-center text-sm text-gray-500">© {new Date().getFullYear()} Your Company. All rights reserved.</div>
  </footer>
);
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/use-cases" element={<UseCases />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/demo" element={<Demo />} />
        {/* Stub route */}
        <Route path="/signup" element={<Pricing />} />
      </Routes>
      <Footer />
    </>
  );
}

