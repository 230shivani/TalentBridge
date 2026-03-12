import React from "react";

export default function Subscription() {
  return (
    <>
      {/* HERO */}
      <section className="pricing-hero">
        <span className="pill">JOB POSTING PLANS</span>
        <h1>Choose the perfect plan for your hiring needs</h1>
        <p>
          Post jobs, reach top talent, and grow your team with flexible
          packages designed for businesses of all sizes.
        </p>

        <div className="billing-toggle">
          <span>Billed monthly</span>
          <div className="toggle"></div>
          <span>
            Billed annually <small>Save 20%</small>
          </span>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="pricing-section">
        <div className="pricing-grid">
          {/* STARTER */}
          <div className="price-card">
            <h3>Starter</h3>
            <p className="sub">Perfect for small teams</p>
            <h2>$49<span>/month</span></h2>

            <ul>
              <li>✔ 5 job postings</li>
              <li>✔ 30 days visibility</li>
              <li>✔ Basic analytics</li>
              <li>✔ Email support</li>
              <li className="disabled">✖ Featured listings</li>
              <li className="disabled">✖ CV search access</li>
            </ul>

            <button className="outline">Get Started</button>
          </div>

          {/* PROFESSIONAL */}
          <div className="price-card popular">
            <span className="badge">MOST POPULAR</span>
            <h3>Professional</h3>
            <p className="sub">Best for growing companies</p>
            <h2>$99<span>/month</span></h2>

            <ul>
              <li>✔ 15 job postings</li>
              <li>✔ 60 days visibility</li>
              <li>✔ Advanced analytics</li>
              <li>✔ Priority support</li>
              <li>✔ Featured listings</li>
              <li className="disabled">✖ CV search access</li>
            </ul>

            <button>Get Started</button>
          </div>

          {/* BUSINESS */}
          <div className="price-card">
            <h3>Business</h3>
            <p className="sub">For established businesses</p>
            <h2>$199<span>/month</span></h2>

            <ul>
              <li>✔ Unlimited job postings</li>
              <li>✔ 90 days visibility</li>
              <li>✔ Advanced analytics</li>
              <li>✔ 24/7 priority support</li>
              <li>✔ Featured listings</li>
              <li>✔ CV search access (100 CVs)</li>
            </ul>

            <button className="outline">Get Started</button>
          </div>

          {/* ENTERPRISE */}
          <div className="price-card">
            <h3>Enterprise</h3>
            <p className="sub">Custom solutions for large teams</p>
            <h2>$499<span>/month</span></h2>

            <ul>
              <li>✔ Unlimited job postings</li>
              <li>✔ Unlimited visibility</li>
              <li>✔ Custom analytics dashboard</li>
              <li>✔ Dedicated account manager</li>
              <li>✔ All featured listings</li>
              <li>✔ Unlimited CV search</li>
            </ul>

            <button className="outline">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pricing-features">
        <div className="feature">
          <div className="icon">🛡️</div>
          <h4>Secure & Reliable</h4>
          <p>
            Your data and transactions are protected with enterprise-grade
            security and SSL encryption.
          </p>
        </div>

        <div className="feature">
          <div className="icon">⏰</div>
          <h4>24/7 Support</h4>
          <p>
            Get help whenever you need it with our round-the-clock customer
            support team.
          </p>
        </div>

        <div className="feature">
          <div className="icon">🔄</div>
          <h4>Flexible Billing</h4>
          <p>
            Upgrade, downgrade, or cancel your plan anytime. No long-term
            contracts required.
          </p>
        </div>
      </section>

      {/* STYLES */}
      <style>{`
        body{
          background:#f8fafc;
          font-family:Inter,sans-serif;
        }

        .pricing-hero{
          padding:90px 6%;
          text-align:center;
          background:linear-gradient(135deg,#eef5ff,#e8fff4);
        }

        .pill{
          background:#dbeafe;
          color:#2563eb;
          padding:6px 16px;
          border-radius:999px;
          font-weight:600;
          font-size:13px;
        }

        .pricing-hero h1{
          font-size:44px;
          margin:20px 0;
        }

        .pricing-hero p{
          max-width:700px;
          margin:auto;
          color:#475569;
        }

        .billing-toggle{
          margin-top:30px;
          display:flex;
          justify-content:center;
          align-items:center;
          gap:12px;
        }

        .toggle{
          width:48px;
          height:26px;
          background:#cbd5e1;
          border-radius:999px;
        }

        .pricing-section{
          padding:80px 6%;
        }

        .pricing-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
          gap:30px;
        }

        .price-card{
          background:#fff;
          padding:40px 30px;
          border-radius:24px;
          box-shadow:0 10px 30px rgba(0,0,0,.08);
          position:relative;
          text-align:center;
        }

        .price-card h3{
          font-size:22px;
        }

        .price-card .sub{
          color:#64748b;
          font-size:14px;
        }

        .price-card h2{
          font-size:42px;
          margin:20px 0;
        }

        .price-card h2 span{
          font-size:16px;
          color:#64748b;
        }

        .price-card ul{
          list-style:none;
          padding:0;
          text-align:left;
          margin:30px 0;
        }

        .price-card li{
          margin-bottom:12px;
          font-size:14px;
        }

        .price-card .disabled{
          color:#94a3b8;
        }

        .price-card button{
          width:100%;
          padding:14px;
          border-radius:12px;
          border:none;
          background:#2563eb;
          color:white;
          font-weight:600;
          cursor:pointer;
        }

        .price-card button.outline{
          background:#fff;
          color:#2563eb;
          border:2px solid #2563eb;
        }

        .popular{
          border:3px solid #2563eb;
          transform:scale(1.03);
        }

        .popular .badge{
          position:absolute;
          top:-14px;
          left:50%;
          transform:translateX(-50%);
          background:#2563eb;
          color:#fff;
          padding:6px 14px;
          border-radius:999px;
          font-size:12px;
        }

        .pricing-features{
          padding:80px 6%;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
          gap:30px;
        }

        .feature{
          background:#fff;
          padding:40px;
          border-radius:22px;
          text-align:center;
          box-shadow:0 10px 30px rgba(0,0,0,.06);
        }

        .feature .icon{
          font-size:34px;
          margin-bottom:16px;
        }

        @media(max-width:768px){
          .pricing-hero h1{
            font-size:32px;
          }
          .popular{
            transform:none;
          }
        }
      `}</style>
    </>
  );
}
