import React, { useEffect, useState } from "react";

function StatisticsPage() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("shortenedUrls")) || [];
    setUrls(stored);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Statistics</h2>
      {urls.length === 0 ? (
        <p>No URLs found.</p>
      ) : (
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Short URL</th>
              <th>Original URL</th>
              <th>Created At</th>
              <th>Expiry</th>
              <th>Clicks</th>
              <th>Click Details</th>
            </tr>
          </thead>
          <tbody>
            {urls.map((item, idx) => (
              <tr key={idx}>
                <td>
                  <a href={`/${item.shortcode}`} target="_blank" rel="noreferrer">
                    {window.location.origin}/{item.shortcode}
                  </a>
                </td>
                <td>{item.originalUrl}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>{new Date(item.expiry).toLocaleString()}</td>
                <td>{item.clicks.length}</td>
                <td>
                  <ul>
                    {item.clicks.map((c, i) => (
                      <li key={i}>
                        {c.timestamp} - {c.source} ({c.location})
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StatisticsPage;
