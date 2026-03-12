import React from "react";

export default function Blog() {
  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: "Inter", sans-serif;
          background: #f8fafc;
          color: #0f172a;
        }

        /* ===== HERO ===== */
        .blog-hero {
          padding: 90px 6%;
          background: linear-gradient(135deg, #eef5ff, #e8fff4);
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
          align-items: center;
        }

        .badge {
          background: #22c55e;
          color: #fff;
          padding: 6px 16px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 18px;
        }

        .blog-hero h1 {
          font-size: 48px;
          line-height: 1.2;
          margin-bottom: 18px;
        }

        .blog-hero p {
          font-size: 17px;
          color: #475569;
          max-width: 620px;
        }

        .trending {
          margin-top: 22px;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .tag {
          background: #e2e8f0;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 13px;
        }

        .featured-card {
          background: #020617;
          color: white;
          padding: 42px;
          border-radius: 26px;
          box-shadow: 0 25px 60px rgba(0,0,0,.3);
        }

        .featured-card small {
          letter-spacing: 1px;
          opacity: .7;
        }

        .featured-card h3 {
          font-size: 28px;
          margin: 16px 0 18px;
          line-height: 1.3;
        }

        .featured-meta {
          display: flex;
          gap: 20px;
          font-size: 14px;
          color: #cbd5f5;
        }

        /* ===== CONTENT ===== */
        .blog-container {
          padding: 80px 6%;
          display: grid;
          grid-template-columns: 2.2fr 1fr;
          gap: 40px;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 32px;
        }

        .blog-card {
          background: #fff;
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(0,0,0,.08);
          transition: transform .3s ease;
        }

        .blog-card:hover {
          transform: translateY(-6px);
        }

        .blog-img {
          height: 220px;
        }

        .blog-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .blog-content {
          padding: 26px;
        }

        .blog-content small {
          color: #64748b;
          font-size: 13px;
        }

        .blog-content h4 {
          font-size: 21px;
          margin: 12px 0;
          line-height: 1.3;
        }

        .blog-content p {
          font-size: 14px;
          color: #475569;
          line-height: 1.7;
        }

        .author {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 18px;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #6366f1;
          color: white;
          display: grid;
          place-items: center;
          font-weight: bold;
        }

        /* ===== SIDEBAR ===== */
        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .sidebar-box {
          background: #fff;
          padding: 26px;
          border-radius: 26px;
          box-shadow: 0 15px 35px rgba(0,0,0,.08);
        }

        .sidebar-box h4 {
          margin-bottom: 16px;
        }

        .search input {
          width: 100%;
          padding: 12px 16px;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
        }

        .topic-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .topic-tags span {
          background: #eef2ff;
          color: #3730a3;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 13px;
        }

        .popular p {
          font-size: 14px;
          margin-bottom: 14px;
        }

        .newsletter input {
          width: 100%;
          padding: 12px;
          margin-bottom: 14px;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
        }

        .newsletter button {
          width: 100%;
          padding: 12px;
          border-radius: 14px;
          background: #2563eb;
          color: #fff;
          border: none;
          font-weight: 600;
          cursor: pointer;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 900px) {
          .blog-hero {
            grid-template-columns: 1fr;
          }
          .blog-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="blog-hero">
        <div>
          <span className="badge">Perspective</span>
          <h1>Stories on hiring, growth, and future-ready teams.</h1>
          <p>
            Deep dives, expert playbooks, and real-world interviews to help you
            build meaningful careers and high-performing teams.
          </p>

          <div className="trending">
            <span className="tag">Talent Ops</span>
            <span className="tag">Employer Branding</span>
            <span className="tag">Remote Work</span>
          </div>
        </div>

        <div className="featured-card">
          <small>FEATURED INSIGHT</small>
          <h3>
            Why talent teams are partnering with L&D to build internal mobility.
          </h3>
          <div className="featured-meta">
            <span>⏱ 8 min read</span>
            <span>🔖 Save to library</span>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="blog-container">
        <div className="blog-grid">
          {[
            {
              img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
              title:
                "How to design a candidate experience that actually converts",
              desc:
                "From first touch to offer, learn how top companies build hiring journeys that truly convert.",
              author: "Samira Hodge",
              role: "Employer Brand Lead",
            },
            {
              img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
              title:
                "7 rituals our leadership team uses to stay aligned remotely",
              desc:
                "Dashboards, async standups, and lightweight rituals that keep teams aligned.",
              author: "Devon Marks",
              role: "Chief of Staff",
            },
            {
              img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
              title:
                "Inside the onboarding sprint that ramps new hires in 10 days",
              desc:
                "How structured onboarding improves retention and productivity.",
              author: "Lily Ortega",
              role: "People Programs",
            },
            {
              img: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
              title:
                "What GMV leaders measure to forecast headcount across teams",
              desc:
                "A framework for balancing growth goals with hiring capacity.",
              author: "Jonas Patel",
              role: "Head of Talent Ops",
            },
          ].map((post, i) => (
            <div className="blog-card" key={i}>
              <div className="blog-img">
                <img src={post.img} alt={post.title} />
              </div>
              <div className="blog-content">
                <small>📅 Sep {12 + i} • {6 + i} min read</small>
                <h4>{post.title}</h4>
                <p>{post.desc}</p>

                <div className="author">
                  <div className="avatar">{post.author[0]}</div>
                  <div>
                    <strong>{post.author}</strong>
                    <br />
                    <small>{post.role}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-box search">
            <h4>Search library</h4>
            <input placeholder="Try 'offer letter'" />
          </div>

          <div className="sidebar-box">
            <h4>Topics</h4>
            <div className="topic-tags">
              <span>Hiring</span>
              <span>People Ops</span>
              <span>Leadership</span>
              <span>Remote</span>
              <span>Culture</span>
            </div>
          </div>

          <div className="sidebar-box popular">
            <h4>Popular Reads</h4>
            <p>📄 The 48-hour offer process candidates love</p>
            <p>📘 Structured interviews: scorecards & rubrics</p>
            <p>📊 2025 tech salary benchmarks</p>
          </div>

          <div className="sidebar-box newsletter">
            <h4>Newsletter</h4>
            <p>Join 25,000+ talent leaders getting one actionable idea weekly.</p>
            <input placeholder="you@company.com" />
            <button>Subscribe</button>
          </div>
        </aside>
      </section>
    </>
  );
}
