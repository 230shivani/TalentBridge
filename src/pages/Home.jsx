import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";   

  

export default function Home() {
    

  
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  

  const latestJobs = [
  {
    type: "Full Time",
    title: "Technical Database Engineer",
    location: "New Delhi",
  },
  {
    type: "Freelance",
    title: "Front-end Developer",
    location: "Hyderabad",
  },
  {
    type: "Part Time",
    title: "Product Designer",
    location: "Bangalore",
  },
];

const companies = [
  {
    name: "Software Developers",
    jobs: "5 Open Jobs",
    location: "Greater Noida",
        logo: "/softmechsolutions.jpeg",

  },
  {
    name: "Android Developers",
    jobs: "2 Open Jobs",
    location: "Noida",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",

  },
  {
    name: "AIML Technologies",
    jobs: "0 Open Jobs",
    location: "Delhi",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",


  },
  {
    name: "Sales Excutives",
    jobs: "3 Open Jobs",
    location: "Mumbai",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",

  },
  {
    name: "Human Resource",
    jobs: "4 Open Jobs",
    location: "Pune",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg",


  },
  {
    name: "Market Analysts",
    jobs: "10 Open Jobs",
    location: "Bangalore",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",



  },
  {
    name: "Data Scientists",
    jobs: "6 Open Jobs",
    location: "Hyderabad",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
 },
  {
    name: "Banking Sector",
    jobs: "8 Open Jobs",
    location: "Chennai",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg",
  },
];

 return (
    <div className="app">
          <div className="page-container">
{/* HERO – UNLOCK YOUR NEXT CHAPTER */}
{/* HERO – SOFTMECH JOB PORTAL */}
    <section className="softmech-hero">


  <div className="softmech-hero-inner">


    {/* LEFT CONTENT */}
    <div className="hero-left">
     <span className="hero-badge">
  READY TO FIND YOUR DREAM JOB?
</span>

<h1>
  Take the next step in <br />
   <span>TalentBridge Job Portal</span>
</h1>

<p className="hero-subtext">
  Explore verified job opportunities that match your skills and
  career goals and get hired faster with Talent Bridge.
</p>


      {/* HERO SEARCH */}
      <div className="hero-search single">
  <span className="search-icon">🔍</span>

  <input
    type="text"
    placeholder="Enter skills, job title or location"
  />

  <button className="hero-search-btn">
    Search Jobs
  </button>
</div>


   <div className="hero-stats">
  <div>👥 50k+ Candidates</div>
  <div>🏢 2k+ Companies</div>
  <div>💼 10k+ Jobs</div>
</div>



      {/* STATS */}
      
    </div>

    {/* RIGHT IMAGE */}
    <div className="hero-right">
<img
  src="https://sharjeelanjum.com/html/jobs-portal/images/slider/banner3.jpg"
  alt="Hiring banner"
/>


    </div>

  </div>
</section>


      {/* TOP COMPANIES */}
      <section className="section">
        <span className="section-tag">Here You Can See</span>
        <h2>Top Companies are Hiring</h2>

       <div className="grid companies">
  {companies.map((company, i) => (
    <div className="card company-card" key={i}>
      <img
        src={company.logo}
        alt={company.name}
        className="company-logo"
      />

      <h4>{company.name}</h4>
      <p className="company-location">📍 {company.location}</p>
      <span className="job-pill">{company.jobs}</span>

      <Link
  to={`/company/${company.name}`}
  className="read-more"
>
  View Jobs →
</Link>

    </div>
  ))}
</div>

        <button className="center-btn">View All Featured Companies</button>
      </section>

      
{/* SPLIT HERO – JOB SEEKERS / EMPLOYERS */} 
<section className="split-hero">

  {/* LEFT – JOB SEEKERS */}
  <div className="split-panel seekers">
    <h2>For Job Seekers</h2>

    <div className="split-card">
      <span className="icon blue">🔍</span>
      <div>
        <h4>Find Verified Jobs</h4>
        <p>Access thousands of admin-verified job opportunities</p>
      </div>
    </div>

    <div className="split-card">
      <span className="icon blue">👤</span>
      <div>
        <h4>Build Your Profile</h4>
        <p>Create a comprehensive professional profile</p>
      </div>
    </div>

    <div className="split-card">
      <span className="icon blue">🔔</span>
      <div>
        <h4>Get Instant Alerts</h4>
        <p>Receive notifications for matching opportunities</p>
      </div>
    </div>
  </div>

  {/* RIGHT – EMPLOYERS */}
  <div className="split-panel employers">
    <h2>For Employers</h2>

    <div className="split-card">
      <span className="icon purple">👥</span>
      <div>
        <h4>Access Verified Talent</h4>
        <p>Connect with pre-screened, qualified candidates</p>
      </div>
    </div>

    <div className="split-card">
      <span className="icon purple">💰</span>
      <div>
        <h4>Flexible Pricing</h4>
        <p>Choose subscription plans that fit your hiring needs</p>
      </div>
    </div>

    <div className="split-card">
      <span className="icon purple">📊</span>
      <div>
        <h4>Advanced Analytics</h4>
        <p>Track hiring performance with detailed insights</p>
      </div>
    </div>
  </div>

</section>



      {/* CATEGORIES */}
      <section className="section light">
        <span className="section-tag">Find Your Path</span>
        <h2>
  Explore Opportunities by Category<span style={{ color: "#22c55e" }}></span>
</h2>


        <div className="grid categories">
  {[
    { title: "Business Management", icon: "📊", jobs: "12 Jobs" },
    { title: "Admin", icon: "🗂️", jobs: "8 Jobs" },
    { title: "Information Technology", icon: "💻", jobs: "25 Jobs" },
    { title: "Web Development", icon: "🧑‍💻", jobs: "30 Jobs" },
    { title: "Electronics Technician", icon: "🔧", jobs: "6 Jobs" },
      { title: "Finance & Accounting", icon: "💰", jobs: "14 Jobs" },
  { title: "Digital Marketing", icon: "📢", jobs: "18 Jobs" },
  { title: "Customer Support", icon: "🎧", jobs: "10 Jobs" },

  ]   .map((cat, i) => (
   <Link
    key={i}
    to={`/category/${cat.title.replace(/\s+/g, "-").toLowerCase()}`}
    className="card category-card fancy"
  >
    <div className="category-icon">{cat.icon}</div>
    <h4>{cat.title}</h4>
    <span className="job-pill">{cat.jobs}</span>
  </Link>
  ))}
</div>

        <button className="center-btn">View All Categories</button>
      </section>

      {/* INDUSTRIES */}
      {/* INDUSTRIES */}
<section className="section explore-section">
  <span className="section-tag">Explore Sectors</span>
  <h2>Popular Industries</h2>
 <div className="explore-grid">
    {[
      { name: "Information Technology", icon: "💻", jobs: "32 Jobs" },
      { name: "Banking & Finance", icon: "🏦", jobs: "18 Jobs" },
      { name: "Healthcare", icon: "🩺", jobs: "12 Jobs" },
      { name: "Education", icon: "🎓", jobs: "9 Jobs" },
      { name: "Manufacturing", icon: "🏭", jobs: "15 Jobs" },
      { name: "Marketing & Media", icon: "📢", jobs: "20 Jobs" },
      { name: "E-commerce", icon: "🛒", jobs: "14 Jobs" },
      { name: "Logistics", icon: "🚚", jobs: "8 Jobs" },
    ].map((sector, i) => (
      <div className="explore-card" key={i}>
        <div className="explore-icon">{sector.icon}</div>
        <h4>{sector.name}</h4>
        <span>{sector.jobs}</span>
        <button className="explore-btn">Explore Jobs</button>
      </div>
    ))}
  </div>
</section>

      {/* HOW IT WORKS */}
      
<section className="section light how-premium">
  <span className="section-tag">Simple Steps</span>
  <h2>How It Works</h2>
  <p className="how-subtitle">
    Follow these easy steps to land your dream job faster
  </p>

  <div className="grid how">
    {[
      {
        step: "01",
        title: "Create an Account",
        short: "Register in seconds",
        detail:
          "Sign up using your email or mobile number. Set your preferences and get personalized job recommendations instantly.",
      },
      {
        step: "02",
        title: "Complete Your Profile",
        short: "Let employers know you",
        detail:
          "Add skills, resume, experience and certifications. A complete profile gets 3x more recruiter views.",
      },
      {
        step: "03",
        title: "Apply or Hire",
        short: "Start your journey",
        detail:
          "Apply for jobs with one click or hire top talent directly through our platform.",
      },
    ].map((item, i) => (
      <div className="card how-card premium" key={i}>
        <span className="step-count">{item.step}</span>
        <h4>{item.title}</h4>
        <p className="short-text">{item.short}</p>

        {!isSubscribed ? (
          <div className="locked-content">
            <p>🔒 Subscribe to unlock full details</p>
          </div>
        ) : (
          <p className="detail-text">{item.detail}</p>
        )}
      </div>
    ))}
  </div>

  {!isSubscribed && (
    <div className="subscribe-box">
      <h3>Unlock Detailed Guidance</h3>
      <p>
        Subscribe to access full explanations, expert tips, and priority job
        recommendations.
      </p>
      <button
        className="subscribe-btn"
        onClick={() => setIsSubscribed(true)}
      >
        Subscribe Now
      </button>
    </div>
  )}
</section>


      {/* LATEST JOBS */}
      
<section className="section premium-jobs">
  <span className="section-tag">Premium Jobs</span>
  <h2>Latest Jobs</h2>
  <p className="jobs-subtitle">
    Apply to high-quality jobs curated for professionals
  </p>

  <div className="grid jobs">
    {latestJobs.map((job, i) => (
      <div className="card job-card premium" key={i}>
        <span className="job-type">{job.type}</span>

        <h4>{job.title}</h4>
        <p className="job-location">📍 {job.location}</p>

        {!isSubscribed ? (
          <div className="job-locked">
            <p>🔒 Subscription required to apply</p>
            <button
              className="unlock-btn"
              onClick={() => alert("Please subscribe to apply for jobs")}
            >
              Unlock with Subscription
            </button>
          </div>
        ) : (
          <button
            className="apply-btn premium-apply"
            onClick={() => alert("Application submitted successfully")}
          >
            🚀 Apply Now
          </button>
        )}
      </div>
    ))}
  </div>

  {!isSubscribed && (
    <div className="subscription-cta">
      <h3>Get Access to Premium Jobs</h3>
      <p>
        Subscribe once and apply to unlimited verified jobs with priority
        visibility.
      </p>
      <button
        className="subscribe-btn"
        onClick={() => setIsSubscribed(true)}
      >
        Upgrade to Premium
      </button>
    </div>
  )}
</section>

            {/* SUCCESS STORIES */}
            
<section className="section light success-premium">
  <span className="section-tag">Stories from our community</span>
  <h2>Success Stories</h2>
  <p className="success-subtitle">
    Real experiences from professionals who found success with us
  </p>

  <div className="grid testimonials premium">
    {[
      {
        text:
          "JobsPortal helped me land my dream role within weeks. The platform is simple, fast, and highly effective.",
        name: "Samantha Lee",
        role: "Product Designer, Bright Labs",
        avatar: "SL",
        rating: 5,
      },
      {
        text:
          "As an employer, we hired top-quality candidates faster than ever. The filtering and subscription model is amazing.",
        name: "Michael Robinson",
        role: "HR Manager, SphereTech",
        avatar: "MR",
        rating: 5,
      },
      {
        text:
          "I love the premium job access and direct company connections. Totally worth the subscription.",
        name: "Priya Patel",
        role: "Software Engineer, Connect People",
        avatar: "PP",
        rating: 4,
      },
    ].map((item, i) => (
      <div className="card testimonial-card premium" key={i}>
        <div className="testimonial-header">
          <div className="avatar">{item.avatar}</div>
          <div>
            <h4>{item.name}</h4>
            <span>{item.role}</span>
          </div>
        </div>

        <p className="testimonial-text">“{item.text}”</p>

        <div className="rating">
          {"⭐".repeat(item.rating)}
        </div>
      </div>
    ))}
  </div>
</section>

      
      {/* JOBS BY CITIES */}
<section className="section city-premium">
  <span className="section-tag">Choose Your Location</span>
  <h2>Jobs by Cities</h2>
  <p className="city-subtitle">
    Explore opportunities in top hiring cities across India
  </p>

  <div className="grid cities premium">
    {[
      {
        city: "Noida",
        jobs: "18 Jobs",
        img: "https://images.unsplash.com/photo-1585159812596-7a3d6b9b1f02",
      },
      {
        city: "Pune",
        jobs: "9 Jobs",
        img: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2",
      },
      {
        city: "Delhi",
        jobs: "12 Jobs",
        img: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
      },
      {
        city: "Bangalore",
        jobs: "6 Jobs",
        img: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745",
      },
    ].map((item, i) => (
      <div
        className="city-card premium"
        key={i}
        style={{ backgroundImage: `url(${item.img})` }}
      >
        <div className="city-overlay premium">
          <h3>{item.city}</h3>
          <span>{item.jobs}</span>
          <button className="city-btn">View Jobs →</button>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* NEWSLETTER */}
<section className="newsletter softmech-newsletter">
  <div className="newsletter-inner">

    <div className="newsletter-left">
      <span className="newsletter-badge">
        🚀 SoftMech Career Updates
      </span>

      <h2>
        Get Jobs, Hiring News <br />
        & Career Tips Weekly
      </h2>

      <p>
        Join <strong>50,000+</strong> professionals on SoftMech Job Portal and
        receive verified job alerts, recruiter insights, and career guidance
        directly in your inbox.
      </p>

      <ul className="newsletter-points">
        <li>✔ Verified job alerts</li>
        <li>✔ Early access to premium jobs</li>
        <li>✔ No spam. Unsubscribe anytime</li>
      </ul>
    </div>

    <div className="newsletter-right">
      <div className="newsletter-card">
        <h4>Subscribe to SoftMech</h4>
        <p>Enter your email to start receiving updates</p>

        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email address" />
          <button>Subscribe</button>
        </div>

        <span className="privacy-text">
          🔒 We respect your privacy
        </span>
      </div>
    </div>

  </div>
</section>

      {/* BLOG */}
      {/* BLOG */}
<section className="section blog-premium">
  <span className="section-tag">Insights & Resources</span>
  <h2>Latest Career & Hiring Blogs</h2>
  <p className="blog-subtitle">
    Expert-written articles to help you grow your career and hire smarter
  </p>

  <div className="grid blogs premium">
    {[
      {
        title: "How to design a candidate experience that converts",
        desc: "Learn how top companies attract and retain talent through a seamless hiring journey.",
        img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
        tag: "Hiring",
      },
      {
        title: "7 rituals our leadership team uses remotely",
        desc: "Proven habits that keep remote teams productive, aligned, and motivated.",
        img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
        tag: "Leadership",
      },
      {
        title: "Inside the onboarding sprint that ramps hires fast",
        desc: "Discover how structured onboarding boosts retention and performance.",
        img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
        tag: "Onboarding",
      },
    ].map((blog, i) => (
      <div className="blog-card premium" key={i}>
        <div
          className="blog-image"
          style={{ backgroundImage: `url(${blog.img})` }}
        >
          <span className="blog-tag">{blog.tag}</span>
        </div>

        <div className="blog-content">
          <h4>{blog.title}</h4>
          <p>{blog.desc}</p>

          <div className="blog-footer">
            <span className="read-time">⏱ 5 min read</span>
            <a className="read-link">Read article →</a>
          </div>
        </div>
      </div>
    ))}
  </div>

  <button className="center-btn">View All Blogs</button>
</section>

      

          
        

    </div>
    </div>
  );
}