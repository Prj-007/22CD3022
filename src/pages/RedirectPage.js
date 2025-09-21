import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const RedirectPage = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("shortenedUrls")) || [];
    const entry = saved.find((u) => u.shortcode === shortcode);

    if (!entry) {
      alert("Invalid or expired shortcode!");
      window.location.href = "/";
      return;
    }

    const now = new Date();
    if (new Date(entry.expiresAt) < now) {
      alert("This link has expired!");
      window.location.href = "/";
      return;
    }

    // Record click
    entry.clicks.push({
      timestamp: new Date().toISOString(),
      source: "direct",
      location: "unknown",
    });

    localStorage.setItem("shortenedUrls", JSON.stringify(saved));

    // Redirect
    window.location.href = entry.longUrl;
  }, [shortcode]);

  return <div>Redirecting...</div>;
};

export default RedirectPage;
