import React from "react";

export default function App() {
  const handleAddBot = () => {
    window.location.href =
      "https://slack.com/oauth/v2/authorize?client_id=9568375940145.9930044745958&scope=app_mentions:read,calls:write,channels:history,channels:read,chat:write,commands,emoji:read,groups:history,groups:read,im:history,reactions:read,users:read,mpim:history,im:read&user_scope=groups:history,im:history,im:read,mpim:history,reactions:read";
  };

  const features = [
    {
      icon: "🔗",
      title: "Secure Connection",
      description:
        "Securely connects your Slack workspace with your backend system",
      image: "/security.svg",
    },
    {
      icon: "🧠",
      title: "Auto Sync",
      description: "Automatically syncs channels, messages, and user activity",
      image: "/sync-data.svg",
    },
    {
      icon: "📊",
      title: "Smart Insights",
      description:
        "Get insights, summaries, and automated actions based on conversations",
      image: "/analytics.svg",
    },
    {
      icon: "⚙️",
      title: "Easy Management",
      description: "Manage Slack data from custom dashboard or backend",
      image: "/dashboard.svg",
    },
    {
      icon: "🔄",
      title: "Data Backup",
      description:
        "Fetch channel history for backup, analytics, or internal tools",
      image: "/automation.svg",
    },
    {
      icon: "⚡",
      title: "Boost Productivity",
      description:
        "Data visibility, automation, and syncing without interrupting workflows",
      image: "/slack-bot.svg",
    },
  ];

  return (
    <div className="app-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-image">
            <img src="/hero-bot.svg" alt="Threadly Bot" className="hero-img" />
          </div>
          <div className="container">
            <h1 className="main-title">Threadly</h1>
            <p className="subtitle">Slack Automation Bot for Teams</p>
            <p className="description">
              Organize, sync, and manage your conversations efficiently.
              Automatically fetch, store, and analyze channel messages to track
              discussions, monitor activity, and maintain clean workflows.
            </p>
            <button className="install-btn" onClick={handleAddBot}>
              ➕ Add Bot to Slack
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose Threadly?</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-image-wrapper">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="feature-image"
                  />
                </div>
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">
            Ready to Streamline Your Slack Workspace?
          </h2>
          <p className="cta-text">
            Install Threadly today and experience seamless conversation
            management
          </p>
          <button className="install-btn cta-btn" onClick={handleAddBot}>
            🚀 Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
