import { useState, useEffect, useRef } from "react";

const SOAKD = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeCollection, setActiveCollection] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const C = {
    forest: "#2D5016", sage: "#7A9E6B", oat: "#F5EFE0", berry: "#8B3A62",
    earth: "#6B4226", charcoal: "#2C2C2C", amber: "#C8952E", slate: "#4A6B82",
    evergreen: "#3B6B4A", cream: "#FAF7F0", white: "#FFFFFF", deepNavy: "#1A1F2E",
  };

  const collections = [
    { name: "Gut Restore", color: C.berry, icon: "🫐", desc: "Formulations optimized for digestive health, microbiome diversity, and anti-inflammatory gut support.", flavour: "Wild Blueberry + Cinnamon", ingredients: "Wild Maritime blueberries, Ceylon cinnamon, carrot powder, decaf coffee, vanilla bean" },
    { name: "Steady Energy", color: C.amber, icon: "☕", desc: "Sustained, crash-free energy through balanced macronutrients and adaptogenic support.", flavour: "Mocha + Dark Chocolate", ingredients: "Fair trade dark chocolate, cashews, dates, matcha, maca root, decaf coffee" },
    { name: "Clarity + Focus", color: C.slate, icon: "🌿", desc: "Nootropic and cognitive-support ingredients to fuel your mental performance.", flavour: "Saskatoon Berry + Hemp", ingredients: "Manitoba hemp hearts, Saskatoon berries, rosemary extract, cranberries, vanilla bean" },
    { name: "Immune Shield", color: C.evergreen, icon: "🍊", desc: "Year-round immune support through vitamin C-rich fruits and medicinal mushrooms.", flavour: "Cranberry + Orange + Chaga", ingredients: "Wild-harvested chaga, cranberries, orange zest, banana, Ceylon cinnamon, nutmeg" },
  ];

  const faqs = [
    { q: "How do I prepare SOAKD overnight muesli?", a: "Pour the contents into your SOAKD jar or any container, add your preferred milk or milk alternative to the fill line (about 200ml), shake or stir well, and refrigerate for at least 6 hours or overnight. In the morning, give it a stir and enjoy cold. You can also add your favourite toppings — fresh fruit, nut butter, honey, or extra seeds." },
    { q: "How much protein is in each serving?", a: "Every 96g serving delivers 20g of complete plant protein from sprouted brown rice protein. Sprouting and fermenting the rice boosts lysine and other essential amino acids, making the protein profile comparable to whey in terms of muscle-building effectiveness and digestibility." },
    { q: "What makes DE111® different from other probiotics?", a: "Bacillus subtilis DE111® is a spore-forming probiotic, which means it naturally survives heat, stomach acid, and shelf storage — unlike most probiotic strains that require refrigeration and often die before reaching your gut. Each serving delivers 1 billion CFU that actually arrive alive where they're needed. It's backed by multiple published clinical studies." },
    { q: "Are SOAKD products certified organic?", a: "Yes. Every ingredient marked with an asterisk (*) on our label is certified organic. Our products carry the Canada Organic / Biologique Canada certification, and our production facility holds organic handling certification. We use certified organic ingredients wherever available." },
    { q: "Is SOAKD safe for people with allergies?", a: "SOAKD products are certified gluten-free (<20 ppm). However, some flavours contain tree nuts (cashews) or sesame, and all products carry a 'May contain' advisory for tree nuts, sesame, and/or mustard due to shared facility equipment. Always check the specific allergen statement on each flavour's packaging." },
    { q: "How does the subscription work?", a: "Choose your box size (12, 30, or 50 pouches), pick your flavours, and we'll deliver them on your schedule — every 2, 4, or 6 weeks. Subscribers save 20% on their first box and 15% ongoing, get free shipping, and receive a free SOAKD glass jar with their first order. You can skip, swap flavours, or cancel anytime." },
    { q: "Where do you source your ingredients?", a: "60–70% of our ingredients by volume come from Canadian farms — wild blueberries from the Maritimes, hemp hearts from Manitoba, maple sugar from Quebec, Saskatoon berries from the Prairies, oats from Saskatchewan, and wild-harvested chaga from Northern Ontario. Ingredients that can't be grown in Canada (chia seeds, maca, turmeric) are sourced from certified organic suppliers with full traceability." },
    { q: "What's the shelf life?", a: "SOAKD overnight muesli has a 12-month shelf life from the date of production when stored in a cool, dry place. Each pouch is nitrogen-flushed to displace oxygen, which preserves freshness and protects the probiotic viability through the full shelf life." },
  ];

  const testimonials = [
    { name: "Sarah M.", location: "Toronto, ON", text: "I've tried every overnight oat brand in Canada and SOAKD is on another level. The Wild Blueberry is my morning ritual now. I genuinely feel the difference in my digestion after three weeks.", rating: 5 },
    { name: "James K.", location: "Vancouver, BC", text: "As someone who trains six days a week, the 20g protein without any whey is huge. The Mocha flavour tastes like dessert but actually fuels my mornings. Subscription is a no-brainer.", rating: 5 },
    { name: "Émilie D.", location: "Montreal, QC", text: "J'adore que les ingrédients soient canadiens. The Saskatoon Berry flavour is unlike anything I've ever tasted — it genuinely feels like something only a Canadian brand could make. Brilliant.", rating: 5 },
    { name: "Dr. Priya S.", location: "Ottawa, ON", text: "As a naturopathic doctor, I'm particular about what I recommend. The DE111 probiotic is one of the few strains I trust in a shelf-stable product. The functional collections approach is exactly how nutrition should work.", rating: 5 },
    { name: "Mark T.", location: "Calgary, AB", text: "The Cranberry + Chaga got me through cold season without getting sick once. Could be coincidence, but I'm not stopping. The subscription saves me from ever having to think about breakfast again.", rating: 5 },
  ];

  const vis = (id) => visibleSections.has(id);

  const SectionReveal = ({ id, children, delay = 0 }) => (
    <div
      id={id}
      data-animate
      style={{
        opacity: vis(id) ? 1 : 0,
        transform: vis(id) ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );

  const DropIcon = ({ color = C.forest, size = 24 }) => (
    <svg width={size} height={size * 1.3} viewBox="0 0 28 36" fill="none">
      <path d="M14 3C14 3 4 14 4 20C4 25.5 8.5 30 14 30C19.5 30 24 25.5 24 20C24 14 14 3 14 3Z" fill={color} opacity="0.15" />
      <path d="M14 3C14 3 4 14 4 20C4 25.5 8.5 30 14 30C19.5 30 24 25.5 24 20C24 14 14 3 14 3Z" stroke={color} strokeWidth="1.8" fill="none" />
      <path d="M8 22C9.5 21 11.5 20.5 14 21C16.5 21.5 18.5 21 20 22" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <circle cx="11" cy="17" r="1" fill={color} opacity="0.3" />
      <circle cx="17" cy="16" r="0.8" fill={color} opacity="0.25" />
    </svg>
  );

  const Star = ({ filled = true }) => (
    <span style={{ color: filled ? C.amber : "#ddd", fontSize: "14px" }}>★</span>
  );

  return (
    <div style={{ fontFamily: "'Outfit', 'DM Sans', sans-serif", color: C.charcoal, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,600;0,9..144,700;0,9..144,800;1,9..144,300;1,9..144,400&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #7A9E6B44; }
        @keyframes floatSlow { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes pulse { 0%,100% { opacity: 0.6; } 50% { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(60px); opacity:0; } to { transform: translateX(0); opacity:1; } }
        .nav-link { color: #6B4226; text-decoration: none; font-size: 13px; letter-spacing: 1.5px; font-weight: 500; transition: color 0.2s; }
        .nav-link:hover { color: #2D5016; }
        .btn-primary { background: #2D5016; color: white; border: none; padding: 14px 32px; border-radius: 8px; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 600; letter-spacing: 1px; cursor: pointer; transition: all 0.3s; }
        .btn-primary:hover { background: #1a3a0a; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(45,80,22,0.25); }
        .btn-outline { background: transparent; color: #2D5016; border: 2px solid #2D5016; padding: 12px 28px; border-radius: 8px; font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 600; letter-spacing: 1px; cursor: pointer; transition: all 0.3s; }
        .btn-outline:hover { background: #2D5016; color: white; }
        .faq-item { border-bottom: 1px solid #e8e2d6; cursor: pointer; transition: background 0.2s; }
        .faq-item:hover { background: rgba(245,239,224,0.5); }
        .collection-card { transition: all 0.4s ease; cursor: pointer; }
        .collection-card:hover { transform: translateY(-6px); box-shadow: 0 16px 40px rgba(0,0,0,0.12); }
        .testimonial-card { transition: transform 0.3s; }
        .testimonial-card:hover { transform: scale(1.02); }
      `}</style>

      {/* ════════════════════════════════════════════ */}
      {/* NAVIGATION */}
      {/* ════════════════════════════════════════════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrollY > 60 ? "rgba(250,247,240,0.95)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(12px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid rgba(232,226,214,0.6)" : "none",
        transition: "all 0.4s ease",
        padding: "0 40px",
      }}>
        <div style={{
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          height: "68px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <DropIcon color={C.forest} size={18} />
            <span style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "20px",
              fontWeight: "800", letterSpacing: "4px", color: C.charcoal,
            }}>
              SOAKD<span style={{ color: C.forest, fontSize: "22px" }}>.</span>
            </span>
          </div>

          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            {["Shop", "Collections", "Our Story", "Subscribe"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="nav-link">
                {item.toUpperCase()}
              </a>
            ))}
            <button className="btn-primary" style={{ padding: "10px 24px", fontSize: "12px" }}>
              BUILD MY BOX
            </button>
          </div>
        </div>
      </nav>

      {/* ════════════════════════════════════════════ */}
      {/* HERO */}
      {/* ════════════════════════════════════════════ */}
      <section style={{
        minHeight: "100vh",
        background: `linear-gradient(165deg, ${C.oat} 0%, ${C.cream} 40%, #E8F0E2 100%)`,
        display: "flex", alignItems: "center",
        padding: "120px 40px 80px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative elements */}
        <div style={{
          position: "absolute", top: "15%", right: "8%",
          width: "300px", height: "300px", borderRadius: "50%",
          background: `radial-gradient(circle, rgba(122,158,107,0.12) 0%, transparent 70%)`,
          animation: "floatSlow 8s ease-in-out infinite",
        }} />
        <div style={{
          position: "absolute", bottom: "20%", left: "5%",
          width: "200px", height: "200px", borderRadius: "50%",
          background: `radial-gradient(circle, rgba(139,58,98,0.06) 0%, transparent 70%)`,
          animation: "floatSlow 10s ease-in-out infinite 2s",
        }} />

        <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "60px", flexWrap: "wrap" }}>
            {/* Left content */}
            <div style={{ flex: "1 1 480px" }}>
              <div style={{
                fontSize: "11px", letterSpacing: "4px", color: C.sage,
                fontWeight: "600", marginBottom: "20px",
              }}>
                FUNCTIONAL BREAKFAST
              </div>

              <h1 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(42px, 5.5vw, 68px)",
                fontWeight: "700", lineHeight: "1.08",
                color: C.charcoal, marginBottom: "10px",
              }}>
                Your breakfast<br />
                should <em style={{ fontWeight: "300", color: C.forest }}>do</em><br />
                something.
              </h1>

              <p style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "18px", fontWeight: "300", fontStyle: "italic",
                color: C.earth, opacity: 0.6, marginBottom: "28px",
              }}>
                Good things take overnight.
              </p>

              <p style={{
                fontSize: "16px", lineHeight: "1.75", color: C.earth,
                maxWidth: "440px", marginBottom: "36px", fontWeight: "400",
              }}>
                Organic overnight muesli with 20g plant protein, clinically studied
                probiotics, and targeted superfoods — each flavour designed around
                a specific health outcome. Made with 60–70% Canadian-sourced ingredients.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "40px" }}>
                <button className="btn-primary">BUILD MY BOX</button>
                <button className="btn-outline">TAKE THE QUIZ</button>
              </div>

              {/* Trust badges */}
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "center" }}>
                {["Organic", "Gluten-Free", "Vegan", "Non-GMO", "20g Protein"].map((badge) => (
                  <span key={badge} style={{
                    fontSize: "10px", letterSpacing: "1.5px", color: C.forest,
                    fontWeight: "600", padding: "5px 10px",
                    background: "rgba(45,80,22,0.06)", borderRadius: "20px",
                  }}>
                    {badge.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>

            {/* Right visual — pouch stack */}
            <div style={{
              flex: "1 1 380px", display: "flex", justifyContent: "center",
              position: "relative", minHeight: "420px",
            }}>
              {[
                { emoji: "🫐", color: C.berry, name: "Wild Blueberry", x: 0, y: 0, rot: -3, z: 4 },
                { emoji: "☕", color: C.amber, name: "Mocha", x: 60, y: -30, rot: 4, z: 3 },
                { emoji: "🌿", color: C.slate, name: "Saskatoon Berry", x: -50, y: 50, rot: -6, z: 2 },
                { emoji: "🍊", color: C.evergreen, name: "Cranberry + Chaga", x: 40, y: 80, rot: 5, z: 1 },
              ].map((p, i) => (
                <div key={i} style={{
                  position: "absolute",
                  left: `calc(50% + ${p.x}px - 75px)`,
                  top: `calc(40% + ${p.y}px - 100px)`,
                  width: "150px", height: "210px",
                  background: `linear-gradient(178deg, ${C.oat} 0%, #EDE7D8 100%)`,
                  borderRadius: "10px 10px 18px 18px",
                  boxShadow: "0 12px 32px rgba(0,0,0,0.1), 0 4px 8px rgba(0,0,0,0.06)",
                  transform: `rotate(${p.rot}deg)`,
                  zIndex: p.z,
                  display: "flex", flexDirection: "column",
                  alignItems: "center", justifyContent: "center",
                  padding: "16px",
                  animation: `floatSlow ${7 + i}s ease-in-out infinite ${i * 0.8}s`,
                }}>
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0, height: "5px",
                    background: p.color, borderRadius: "0 0 18px 18px",
                  }} />
                  <div style={{
                    fontSize: "10px", fontWeight: "800", letterSpacing: "3px",
                    color: C.charcoal, marginBottom: "8px",
                  }}>
                    SOAKD<span style={{ color: C.forest }}>.</span>
                  </div>
                  <div style={{ fontSize: "40px", marginBottom: "10px" }}>{p.emoji}</div>
                  <div style={{
                    fontFamily: "'Fraunces', serif", fontSize: "11px",
                    color: C.charcoal, textAlign: "center", lineHeight: "1.3",
                  }}>
                    {p.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* SOCIAL PROOF BAR */}
      {/* ════════════════════════════════════════════ */}
      <section style={{
        background: C.white, borderTop: `1px solid ${C.oat}`,
        borderBottom: `1px solid ${C.oat}`, padding: "24px 40px",
      }}>
        <div style={{
          maxWidth: "900px", margin: "0 auto",
          display: "flex", justifyContent: "center", alignItems: "center",
          gap: "40px", flexWrap: "wrap",
        }}>
          <span style={{ fontSize: "11px", letterSpacing: "3px", color: C.sage, fontWeight: "500" }}>TRUSTED BY</span>
          {["Registered Dietitians", "Olympic Athletes", "5,000+ Subscribers", "★★★★★ 4.9 Avg Rating"].map((item, i) => (
            <span key={i} style={{
              fontSize: "12px", fontWeight: "600", color: C.earth, letterSpacing: "0.5px",
            }}>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* HOW IT WORKS */}
      {/* ════════════════════════════════════════════ */}
      <section style={{ background: C.cream, padding: "100px 40px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <SectionReveal id="how-it-works">
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                EFFORTLESS NUTRITION
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.charcoal, marginTop: "12px",
              }}>
                Three steps. Thirty seconds.
              </h2>
              <p style={{
                fontFamily: "'Fraunces', serif", fontStyle: "italic",
                fontSize: "16px", color: C.earth, opacity: 0.5, marginTop: "8px",
              }}>
                Then let time do the rest.
              </p>
            </div>
          </SectionReveal>

          <div style={{ display: "flex", gap: "32px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { step: "01", title: "Pour", desc: "Empty your SOAKD pouch into the signature glass jar. Each 96g serving is pre-measured with the perfect ratio of oats, protein, seeds, and superfoods.", icon: "↓", time: "10 sec" },
              { step: "02", title: "Shake", desc: "Add your favourite milk or milk alternative to the fill line (about 200ml). Seal the jar, shake well, and place in the fridge. The chia seeds and guar gum will do their magic overnight.", icon: "🥛", time: "15 sec" },
              { step: "03", title: "Savour", desc: "Wake up to a creamy, crunchy, protein-packed breakfast that's ready to grab and go. Add toppings if you like, or enjoy it exactly as it is. Your gut, your energy, your call.", icon: "✨", time: "6+ hours later" },
            ].map((s, i) => (
              <SectionReveal key={i} id={`step-${i}`} delay={i * 0.15}>
                <div style={{
                  flex: "1 1 260px", maxWidth: "300px",
                  background: C.white, borderRadius: "16px",
                  padding: "36px 28px", position: "relative",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                }}>
                  <div style={{
                    position: "absolute", top: "-14px", left: "28px",
                    background: C.forest, color: C.white,
                    fontFamily: "'Fraunces', serif", fontSize: "13px",
                    fontWeight: "700", padding: "6px 14px", borderRadius: "20px",
                  }}>
                    {s.step}
                  </div>
                  <div style={{ fontSize: "36px", marginBottom: "16px", marginTop: "8px" }}>{s.icon}</div>
                  <h3 style={{
                    fontFamily: "'Fraunces', serif", fontSize: "24px",
                    fontWeight: "700", color: C.charcoal, marginBottom: "10px",
                  }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "14px", lineHeight: "1.7", color: C.earth, marginBottom: "14px" }}>
                    {s.desc}
                  </p>
                  <span style={{
                    fontSize: "10px", letterSpacing: "1.5px", color: C.sage,
                    fontWeight: "600", background: "rgba(122,158,107,0.1)",
                    padding: "4px 10px", borderRadius: "12px",
                  }}>
                    {s.time.toUpperCase()}
                  </span>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* FUNCTIONAL COLLECTIONS */}
      {/* ════════════════════════════════════════════ */}
      <section id="collections" style={{
        background: C.white, padding: "100px 40px",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <SectionReveal id="collections-head">
            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                NOT JUST FLAVOURS
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.charcoal, marginTop: "12px",
              }}>
                Functional Collections
              </h2>
              <p style={{
                fontSize: "16px", color: C.earth, maxWidth: "520px",
                margin: "14px auto 0", lineHeight: "1.7",
              }}>
                Every SOAKD flavour is formulated around a primary health benefit.
                Your breakfast doesn't just taste good — it does something specific for your body.
              </p>
            </div>
          </SectionReveal>

          {/* Collection tabs */}
          <div style={{
            display: "flex", gap: "8px", justifyContent: "center",
            marginBottom: "40px", flexWrap: "wrap",
          }}>
            {collections.map((col, i) => (
              <button
                key={i}
                onClick={() => setActiveCollection(i)}
                className="collection-card"
                style={{
                  padding: "10px 22px", border: "none", borderRadius: "24px",
                  background: activeCollection === i ? col.color : "rgba(0,0,0,0.04)",
                  color: activeCollection === i ? "white" : C.earth,
                  fontFamily: "'Outfit', sans-serif", fontSize: "13px",
                  fontWeight: "600", letterSpacing: "0.5px", cursor: "pointer",
                  transition: "all 0.3s",
                }}
              >
                {col.icon} {col.name}
              </button>
            ))}
          </div>

          {/* Active collection detail */}
          <div style={{
            background: `linear-gradient(135deg, ${collections[activeCollection].color}08, ${collections[activeCollection].color}15)`,
            borderRadius: "20px", padding: "48px 44px",
            border: `1px solid ${collections[activeCollection].color}20`,
            display: "flex", gap: "40px", flexWrap: "wrap", alignItems: "center",
            transition: "all 0.4s ease",
          }}>
            <div style={{ flex: "1 1 100px", textAlign: "center" }}>
              <div style={{
                fontSize: "80px", lineHeight: "1",
                animation: "floatSlow 4s ease-in-out infinite",
              }}>
                {collections[activeCollection].icon}
              </div>
            </div>
            <div style={{ flex: "2 1 360px" }}>
              <div style={{
                display: "inline-block", background: collections[activeCollection].color,
                color: "white", fontSize: "10px", letterSpacing: "2px",
                fontWeight: "700", padding: "5px 14px", borderRadius: "12px",
                marginBottom: "14px",
              }}>
                {collections[activeCollection].name.toUpperCase()}
              </div>
              <h3 style={{
                fontFamily: "'Fraunces', serif", fontSize: "28px",
                fontWeight: "700", color: C.charcoal, marginBottom: "12px",
              }}>
                {collections[activeCollection].flavour}
              </h3>
              <p style={{ fontSize: "15px", lineHeight: "1.7", color: C.earth, marginBottom: "16px" }}>
                {collections[activeCollection].desc}
              </p>
              <div style={{
                fontSize: "12px", color: C.earth, opacity: 0.6, lineHeight: "1.6",
              }}>
                <span style={{ fontWeight: "600", color: C.charcoal }}>Key ingredients: </span>
                {collections[activeCollection].ingredients}
              </div>
              <button className="btn-primary" style={{ marginTop: "24px", fontSize: "12px" }}>
                SHOP {collections[activeCollection].name.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* WHAT'S INSIDE */}
      {/* ════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(175deg, ${C.oat} 0%, #E8F0E2 100%)`,
        padding: "100px 40px",
      }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <SectionReveal id="whats-inside">
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                WHAT'S INSIDE EVERY POUCH
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.charcoal, marginTop: "12px",
              }}>
                Ingredients with purpose.
              </h2>
            </div>
          </SectionReveal>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { icon: "🌾", name: "GF Rolled Oats", source: "Saskatchewan", desc: "Complex carbs, beta-glucan fibre, prebiotic resistant starch for sustained energy and blood sugar stability." },
              { icon: "💪", name: "Sprouted Brown Rice Protein", source: "North America", desc: "20g complete plant protein per serving. Sprouting boosts lysine — as effective as whey for muscle growth." },
              { icon: "🫘", name: "Chia Seeds", source: "Organic Certified", desc: "Omega-3 ALA, soluble fibre. Creates the signature creamy texture when soaked overnight." },
              { icon: "🦠", name: "Bacillus subtilis DE111®", source: "Clinically Studied", desc: "Spore-forming probiotic. 1 billion CFU that survives heat, stomach acid, and shelf storage — alive when it matters." },
              { icon: "🌻", name: "Sunflower Seeds", source: "Canadian Prairies", desc: "Rich in vitamin E and magnesium. Adds crunch and healthy fats for satiety." },
              { icon: "🧂", name: "Himalayan Pink Salt", source: "Mineral-Rich", desc: "Trace minerals and natural flavour enhancement. Just enough to bring every other ingredient to life." },
            ].map((item, i) => (
              <SectionReveal key={i} id={`ingredient-${i}`} delay={i * 0.08}>
                <div style={{
                  flex: "1 1 280px", maxWidth: "300px",
                  background: C.white, borderRadius: "14px",
                  padding: "28px 24px",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  borderLeft: `3px solid ${C.sage}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                    <span style={{ fontSize: "28px" }}>{item.icon}</span>
                    <span style={{
                      fontSize: "9px", letterSpacing: "1px", color: C.sage,
                      fontWeight: "600", background: "rgba(122,158,107,0.1)",
                      padding: "3px 8px", borderRadius: "8px",
                    }}>
                      {item.source.toUpperCase()}
                    </span>
                  </div>
                  <h4 style={{
                    fontFamily: "'Fraunces', serif", fontSize: "17px",
                    fontWeight: "600", color: C.charcoal, marginBottom: "8px",
                  }}>
                    {item.name}
                  </h4>
                  <p style={{ fontSize: "13px", lineHeight: "1.65", color: C.earth }}>
                    {item.desc}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* OUR STORY */}
      {/* ════════════════════════════════════════════ */}
      <section id="our-story" style={{
        background: C.white, padding: "100px 40px",
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <SectionReveal id="story-section">
            <div style={{ display: "flex", gap: "48px", flexWrap: "wrap", alignItems: "center" }}>
              {/* Visual */}
              <div style={{
                flex: "1 1 300px",
                background: `linear-gradient(150deg, ${C.forest} 0%, #1a3a0a 100%)`,
                borderRadius: "20px", padding: "48px 32px",
                textAlign: "center", minHeight: "360px",
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute", inset: 0,
                  background: "radial-gradient(circle at 30% 40%, rgba(122,158,107,0.2) 0%, transparent 60%)",
                }} />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <DropIcon color="rgba(255,255,255,0.8)" size={48} />
                  <div style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: "28px",
                    fontWeight: "800", letterSpacing: "6px", color: "white",
                    marginTop: "16px",
                  }}>
                    SOAKD<span style={{ color: C.sage }}>.</span>
                  </div>
                  <div style={{
                    fontFamily: "'Fraunces', serif", fontSize: "14px",
                    fontStyle: "italic", color: "rgba(255,255,255,0.5)",
                    marginTop: "8px",
                  }}>
                    Good things take overnight.
                  </div>
                  <div style={{
                    marginTop: "28px", fontSize: "11px", letterSpacing: "3px",
                    color: "rgba(255,255,255,0.3)",
                  }}>
                    EST. 2026 · CANADA
                  </div>
                </div>
              </div>

              {/* Story text */}
              <div style={{ flex: "1 1 360px" }}>
                <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                  OUR STORY
                </span>
                <h2 style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: "34px", fontWeight: "700",
                  color: C.charcoal, marginTop: "12px", marginBottom: "20px",
                  lineHeight: "1.2",
                }}>
                  We got tired of breakfast<br />that didn't do anything.
                </h2>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: C.earth, marginBottom: "16px" }}>
                  Most breakfast options are either convenient but nutritionally empty, or healthy but a chore to prepare. We believed you shouldn't have to choose. So we built SOAKD — overnight muesli where every single ingredient earns its place.
                </p>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: C.earth, marginBottom: "16px" }}>
                  Not just protein for the sake of a label claim. Not probiotics as a marketing buzzword. Every formulation starts with a functional question: what should this breakfast <em>do</em> for the person eating it? Then we source the best organic ingredients — 60–70% from Canadian farms — to answer that question.
                </p>
                <p style={{ fontSize: "15px", lineHeight: "1.8", color: C.earth, marginBottom: "24px" }}>
                  Wild blueberries from the Maritimes. Hemp hearts from Manitoba. Chaga harvested from Northern Ontario birch forests. Maple sugar from Quebec. This isn't a sourcing strategy — it's a love letter to the land we live on.
                </p>
                <div style={{ display: "flex", gap: "28px", flexWrap: "wrap" }}>
                  {[
                    { num: "60–70%", label: "Canadian sourced" },
                    { num: "20g", label: "Plant protein" },
                    { num: "1B", label: "CFU probiotics" },
                  ].map((stat, i) => (
                    <div key={i}>
                      <div style={{
                        fontFamily: "'Fraunces', serif", fontSize: "28px",
                        fontWeight: "700", color: C.forest,
                      }}>
                        {stat.num}
                      </div>
                      <div style={{ fontSize: "11px", color: C.earth, opacity: 0.6, letterSpacing: "0.5px" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* SUBSCRIBE & SAVE */}
      {/* ════════════════════════════════════════════ */}
      <section id="subscribe" style={{
        background: `linear-gradient(160deg, ${C.deepNavy} 0%, #0f1318 100%)`,
        padding: "100px 40px", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 20% 50%, rgba(45,80,22,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(122,158,107,0.08) 0%, transparent 50%)",
        }} />
        <div style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <SectionReveal id="subscribe-section">
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                SUBSCRIBE & SAVE
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.white, marginTop: "12px",
              }}>
                Build your box. Own your mornings.
              </h2>
              <p style={{
                fontSize: "15px", color: "rgba(255,255,255,0.45)",
                maxWidth: "480px", margin: "14px auto 0", lineHeight: "1.7",
              }}>
                Mix and match from all four functional collections. Skip, swap, or cancel anytime. Your breakfast, your rules.
              </p>
            </div>
          </SectionReveal>

          <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
            {[
              { size: "12", label: "Starter Box", price: "$52 – $58", perMeal: "$4.36/meal", savings: "20% OFF FIRST BOX", popular: false },
              { size: "30", label: "Monthly Box", price: "$120 – $140", perMeal: "$4.02/meal", savings: "20% OFF FIRST BOX", popular: true },
              { size: "50", label: "Family Box", price: "$190 – $220", perMeal: "$3.89/meal", savings: "20% OFF FIRST BOX", popular: false },
            ].map((plan, i) => (
              <SectionReveal key={i} id={`plan-${i}`} delay={i * 0.12}>
                <div style={{
                  width: "280px",
                  background: plan.popular ? `linear-gradient(160deg, ${C.forest}, #1a3a0a)` : "rgba(255,255,255,0.04)",
                  borderRadius: "16px",
                  padding: "32px 28px",
                  border: plan.popular ? "none" : "1px solid rgba(255,255,255,0.08)",
                  position: "relative",
                  transition: "transform 0.3s",
                }}>
                  {plan.popular && (
                    <div style={{
                      position: "absolute", top: "-10px", left: "50%", transform: "translateX(-50%)",
                      background: C.amber, color: "white", fontSize: "9px",
                      letterSpacing: "2px", fontWeight: "700", padding: "4px 14px",
                      borderRadius: "12px",
                    }}>
                      MOST POPULAR
                    </div>
                  )}
                  <div style={{
                    fontFamily: "'Fraunces', serif", fontSize: "48px",
                    fontWeight: "800", color: plan.popular ? "white" : "rgba(255,255,255,0.8)",
                    marginBottom: "4px",
                  }}>
                    {plan.size}
                  </div>
                  <div style={{
                    fontSize: "13px", fontWeight: "600",
                    color: plan.popular ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.5)",
                    letterSpacing: "1px", marginBottom: "16px",
                  }}>
                    {plan.label.toUpperCase()} · POUCHES
                  </div>
                  <div style={{
                    fontFamily: "'Fraunces', serif", fontSize: "22px",
                    fontWeight: "700", color: plan.popular ? "white" : "rgba(255,255,255,0.8)",
                    marginBottom: "4px",
                  }}>
                    {plan.price}
                  </div>
                  <div style={{
                    fontSize: "12px", color: plan.popular ? C.sage : "rgba(255,255,255,0.35)",
                    marginBottom: "16px",
                  }}>
                    {plan.perMeal}
                  </div>
                  <div style={{
                    fontSize: "10px", letterSpacing: "1.5px", fontWeight: "700",
                    color: C.amber, marginBottom: "20px",
                  }}>
                    {plan.savings}
                  </div>

                  {["Free shipping", "Free SOAKD jar", "Skip or cancel anytime", "Early access to new flavours"].map((perk, j) => (
                    <div key={j} style={{
                      fontSize: "12px", color: plan.popular ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)",
                      padding: "5px 0", borderTop: `1px solid ${plan.popular ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.04)"}`,
                    }}>
                      ✓ {perk}
                    </div>
                  ))}

                  <button
                    className={plan.popular ? "" : "btn-outline"}
                    style={{
                      width: "100%", marginTop: "20px", padding: "12px",
                      borderRadius: "8px", cursor: "pointer",
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: "12px", fontWeight: "600", letterSpacing: "1px",
                      ...(plan.popular
                        ? { background: "white", color: C.forest, border: "none" }
                        : { borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }),
                      transition: "all 0.3s",
                    }}
                  >
                    BUILD MY BOX
                  </button>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* TESTIMONIALS */}
      {/* ════════════════════════════════════════════ */}
      <section style={{ background: C.cream, padding: "100px 40px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <SectionReveal id="testimonials-head">
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                WHAT PEOPLE ARE SAYING
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.charcoal, marginTop: "12px",
              }}>
                Real reviews. No fluff.
              </h2>
            </div>
          </SectionReveal>

          <div style={{
            display: "flex", gap: "18px", flexWrap: "wrap", justifyContent: "center",
          }}>
            {testimonials.map((t, i) => (
              <SectionReveal key={i} id={`testimonial-${i}`} delay={i * 0.1}>
                <div
                  className="testimonial-card"
                  style={{
                    flex: "1 1 200px", maxWidth: "260px",
                    background: C.white, borderRadius: "14px",
                    padding: "24px 22px",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <div style={{ marginBottom: "10px" }}>
                    {[...Array(t.rating)].map((_, j) => <Star key={j} />)}
                  </div>
                  <p style={{
                    fontSize: "13px", lineHeight: "1.7", color: C.earth,
                    marginBottom: "16px", fontStyle: "italic",
                  }}>
                    "{t.text}"
                  </p>
                  <div style={{ borderTop: `1px solid ${C.oat}`, paddingTop: "12px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: C.charcoal }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: "11px", color: C.sage }}>
                      {t.location}
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* FAQ */}
      {/* ════════════════════════════════════════════ */}
      <section style={{ background: C.white, padding: "100px 40px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <SectionReveal id="faq-head">
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <span style={{ fontSize: "11px", letterSpacing: "4px", color: C.sage, fontWeight: "600" }}>
                QUESTIONS
              </span>
              <h2 style={{
                fontFamily: "'Fraunces', Georgia, serif",
                fontSize: "clamp(32px, 4vw, 44px)", fontWeight: "700",
                color: C.charcoal, marginTop: "12px",
              }}>
                Frequently asked
              </h2>
            </div>
          </SectionReveal>

          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item"
              onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              style={{ padding: "20px 0" }}
            >
              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <h4 style={{
                  fontFamily: "'Fraunces', serif", fontSize: "16px",
                  fontWeight: "600", color: C.charcoal, flex: 1,
                  paddingRight: "16px",
                }}>
                  {faq.q}
                </h4>
                <span style={{
                  fontSize: "20px", color: C.sage,
                  transform: activeFaq === i ? "rotate(45deg)" : "rotate(0)",
                  transition: "transform 0.3s",
                  flexShrink: 0,
                }}>
                  +
                </span>
              </div>
              <div style={{
                maxHeight: activeFaq === i ? "300px" : "0",
                overflow: "hidden",
                transition: "max-height 0.4s ease, opacity 0.3s ease",
                opacity: activeFaq === i ? 1 : 0,
              }}>
                <p style={{
                  fontSize: "14px", lineHeight: "1.75", color: C.earth,
                  paddingTop: "12px", paddingRight: "40px",
                }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* NEWSLETTER / CTA */}
      {/* ════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(160deg, ${C.oat} 0%, #E8F0E2 100%)`,
        padding: "80px 40px",
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <SectionReveal id="newsletter">
            <DropIcon color={C.forest} size={32} />
            <h2 style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: "30px", fontWeight: "700",
              color: C.charcoal, marginTop: "16px", marginBottom: "10px",
            }}>
              Join the SOAKD community.
            </h2>
            <p style={{
              fontSize: "15px", color: C.earth, marginBottom: "28px",
              lineHeight: "1.7",
            }}>
              Get early access to new flavours, exclusive subscriber perks, functional nutrition tips, and 15% off your first order.
            </p>
            <div style={{
              display: "flex", gap: "10px", maxWidth: "440px", margin: "0 auto",
            }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  flex: 1, padding: "14px 18px", borderRadius: "8px",
                  border: `1px solid #d6d0c4`, background: C.white,
                  fontFamily: "'Outfit', sans-serif", fontSize: "14px",
                  color: C.charcoal, outline: "none",
                }}
              />
              <button className="btn-primary" style={{ whiteSpace: "nowrap" }}>
                SIGN UP
              </button>
            </div>
            <p style={{
              fontSize: "11px", color: C.earth, opacity: 0.4,
              marginTop: "12px",
            }}>
              No spam. Unsubscribe anytime. We respect your inbox.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════ */}
      {/* FOOTER */}
      {/* ════════════════════════════════════════════ */}
      <footer style={{
        background: C.charcoal, padding: "64px 40px 32px",
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{
            display: "flex", gap: "48px", flexWrap: "wrap",
            paddingBottom: "40px", borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}>
            {/* Brand column */}
            <div style={{ flex: "1 1 260px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                <DropIcon color="rgba(255,255,255,0.7)" size={16} />
                <span style={{
                  fontSize: "18px", fontWeight: "800", letterSpacing: "4px", color: "white",
                }}>
                  SOAKD<span style={{ color: C.sage }}>.</span>
                </span>
              </div>
              <p style={{
                fontFamily: "'Fraunces', serif", fontStyle: "italic",
                fontSize: "13px", color: "rgba(255,255,255,0.35)",
                marginBottom: "16px",
              }}>
                Good things take overnight.
              </p>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)", lineHeight: "1.7" }}>
                Organic functional breakfast, made with Canadian-sourced ingredients. 20g plant protein, probiotics, and targeted superfoods in every pouch.
              </p>
            </div>

            {/* Shop column */}
            <div style={{ flex: "0 1 160px" }}>
              <h4 style={{
                fontSize: "11px", letterSpacing: "2px", color: C.sage,
                fontWeight: "600", marginBottom: "16px",
              }}>
                SHOP
              </h4>
              {["All Products", "Build My Box", "Gut Restore", "Steady Energy", "Clarity + Focus", "Immune Shield", "Bulk Muesli", "Gift Cards"].map((link) => (
                <a key={link} href="#" style={{
                  display: "block", fontSize: "13px", color: "rgba(255,255,255,0.4)",
                  textDecoration: "none", marginBottom: "10px", transition: "color 0.2s",
                }}>
                  {link}
                </a>
              ))}
            </div>

            {/* Learn column */}
            <div style={{ flex: "0 1 160px" }}>
              <h4 style={{
                fontSize: "11px", letterSpacing: "2px", color: C.sage,
                fontWeight: "600", marginBottom: "16px",
              }}>
                LEARN
              </h4>
              {["Our Story", "Ingredients", "Subscribe & Save", "Functional Health Blog", "Recipes", "Reviews", "Help Centre", "Find Us In Store"].map((link) => (
                <a key={link} href="#" style={{
                  display: "block", fontSize: "13px", color: "rgba(255,255,255,0.4)",
                  textDecoration: "none", marginBottom: "10px",
                }}>
                  {link}
                </a>
              ))}
            </div>

            {/* Company column */}
            <div style={{ flex: "0 1 160px" }}>
              <h4 style={{
                fontSize: "11px", letterSpacing: "2px", color: C.sage,
                fontWeight: "600", marginBottom: "16px",
              }}>
                COMPANY
              </h4>
              {["About Us", "Careers", "Affiliate Program", "Wholesale", "Press", "Contact", "Privacy Policy", "Terms of Service"].map((link) => (
                <a key={link} href="#" style={{
                  display: "block", fontSize: "13px", color: "rgba(255,255,255,0.4)",
                  textDecoration: "none", marginBottom: "10px",
                }}>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            paddingTop: "24px", flexWrap: "wrap", gap: "12px",
          }}>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.2)" }}>
              © 2026 SOAKD Foods Inc. All rights reserved. Made in Canada.
            </span>
            <div style={{ display: "flex", gap: "20px" }}>
              {["Instagram", "Facebook", "TikTok", "YouTube"].map((social) => (
                <a key={social} href="#" style={{
                  fontSize: "11px", color: "rgba(255,255,255,0.3)",
                  textDecoration: "none", letterSpacing: "1px",
                }}>
                  {social}
                </a>
              ))}
            </div>
            <div style={{ display: "flex", gap: "16px" }}>
              {["CAN", "USA"].map((region) => (
                <span key={region} style={{
                  fontSize: "10px", letterSpacing: "1.5px",
                  color: region === "CAN" ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.2)",
                  fontWeight: region === "CAN" ? "600" : "400",
                  cursor: "pointer",
                }}>
                  {region}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SOAKD;
