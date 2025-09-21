import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Paper,
} from "@mui/material";

function ShortenerPage() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [validity, setValidity] = useState(30); // default 30 minutes
  const [shortcode, setShortcode] = useState("");
  const [results, setResults] = useState([]);

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleShorten = () => {
    // validation
    if (!originalUrl || !isValidUrl(originalUrl)) {
      alert("Please enter a valid URL");
      return;
    }
    if (validity <= 0 || isNaN(validity)) {
      alert("Validity must be a positive number");
      return;
    }

    // auto-generate shortcode if empty
    const generatedCode =
      shortcode.trim() || Math.random().toString(36).substring(2, 8);

    // create new short URL object
    const newUrl = {
      originalUrl,
      shortcode: generatedCode,
      createdAt: new Date().toISOString(),
      expiry: new Date(Date.now() + validity * 60000).toISOString(),
      clicks: [],
    };

    // save to localStorage
    const stored = JSON.parse(localStorage.getItem("shortenedUrls")) || [];
    // check uniqueness of shortcode
    if (stored.find((item) => item.shortcode === generatedCode)) {
      alert("Shortcode already exists. Try another.");
      return;
    }
    stored.push(newUrl);
    localStorage.setItem("shortenedUrls", JSON.stringify(stored));

    // update UI
    setResults([...results, newUrl]);

    // reset inputs
    setOriginalUrl("");
    setValidity(30);
    setShortcode("");
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        URL Shortener
      </Typography>

      {/* Form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Enter Long URL"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              type="number"
              label="Validity (minutes)"
              value={validity}
              onChange={(e) => setValidity(Number(e.target.value))}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Custom Shortcode (optional)"
              value={shortcode}
              onChange={(e) => setShortcode(e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleShorten}
            >
              Shorten
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Results */}
      <Box>
        <Typography variant="h5" gutterBottom>
          Shortened URLs
        </Typography>
        {results.length === 0 ? (
          <Typography>No URLs yet</Typography>
        ) : (
          results.map((r, idx) => (
            <Paper key={idx} sx={{ p: 2, mb: 2 }}>
              <Typography>
                <strong>Short URL: </strong>
                <a
                  href={`/${r.shortcode}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {window.location.origin}/{r.shortcode}
                </a>
              </Typography>
              <Typography>
                <strong>Expiry:</strong>{" "}
                {new Date(r.expiry).toLocaleString()}
              </Typography>
              <Typography>
                <strong>Original URL:</strong> {r.originalUrl}
              </Typography>
            </Paper>
          ))
        )}
      </Box>
    </Container>
  );
}

export default ShortenerPage;
