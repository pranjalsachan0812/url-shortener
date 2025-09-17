import React, { useState, useEffect } from 'react';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [isValidUrl, setIsValidUrl] = useState(true);

  useEffect(() => {
    document.title = 'TinyURL';
  }, []);

  // Validate URL format (basic)
  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleChange = (e) => {
    const val = e.target.value.trim();
    setLongUrl(val);
    setIsValidUrl(validateUrl(val) || val === '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateUrl(longUrl)) {
      setIsValidUrl(false);
      setError('Please enter a valid URL');
      setShortUrl('');
      return;
    }

    setError('');
    setShortUrl('');
    setCopied(false);
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: longUrl }),
      });
      const data = await response.json();
      setLoading(false);
      if (response.ok) {
        setShortUrl(data.shortUrl);
      } else {
        setError(data.error || 'Failed to shorten URL');
      }
    } catch {
      setLoading(false);
      setError('Cannot connect to backend');
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setLongUrl(text);
      setIsValidUrl(validateUrl(text));
      setError('');
    } catch {
      setError('Clipboard access denied');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Simple CSS-in-JS styles
  const styles = {
    container: {
      height: '100vh',
      backgroundColor: '#f6f6f6',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    title: {
      fontWeight: 'bold',
      fontSize: '3rem',
      color: '#222',
      marginBottom: '1rem',
    },
    form: {
      width: '100%',
      maxWidth: 600,
      display: 'flex',
      gap: 10,
    },
    input: {
      flex: 1,
      padding: '15px 20px',
      fontSize: '1.25rem',
      borderRadius: 6,
      border: `2px solid ${!isValidUrl ? '#d32f2f' : inputFocused ? '#0053ba' : '#ddd'}`,
      outline: 'none',
      transition: 'border-color 0.3s',
      boxShadow: !isValidUrl ? '0 0 8px #d32f2f66' : 'none',
    },
    pasteButton: {
      backgroundColor: '#0288d1',
      color: 'white',
      border: 'none',
      borderRadius: 6,
      padding: '0 15px',
      fontSize: '1.1rem',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    },
    pasteButtonHover: {
      backgroundColor: '#0277bd',
    },
    submitButton: {
      padding: '0 30px',
      borderRadius: 6,
      border: 'none',
      backgroundColor: '#0053ba',
      color: 'white',
      fontSize: '1.25rem',
      fontWeight: '700',
      cursor: loading ? 'wait' : 'pointer',
      transition: 'background-color 0.3s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    submitButtonHover: {
      backgroundColor: '#003d8f',
    },
    shortUrlText: {
      fontSize: '1.5rem',
      color: '#0053ba',
      fontWeight: '700',
      textDecoration: 'none',
      userSelect: 'all',
      borderBottom: '2px solid #0053ba',
    },
    copyButton: {
      marginLeft: 15,
      padding: '6px 12px',
      fontSize: '1rem',
      borderRadius: 6,
      border: 'none',
      backgroundColor: '#007bff',
      color: 'white',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    },
    copyButtonHover: {
      backgroundColor: '#0056b3',
    },
    copiedText: {
      marginLeft: 10,
      color: '#28a745',
      fontWeight: '600',
      transition: 'opacity 0.3s',
    },
    errorText: {
      marginTop: 30,
      color: '#d32f2f',
      fontWeight: '600',
      userSelect: 'none',
      transition: 'opacity 0.3s',
    },
    footer: {
      marginTop: 'auto',
      padding: 20,
      color: '#777',
      fontSize: '0.9rem',
    },
    spinner: {
      width: 20,
      height: 20,
      border: '3px solid #fff',
      borderTop: '3px solid transparent',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>TinyURL</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="url"
          placeholder="Enter a long URL to make tiny"
          value={longUrl}
          onChange={handleChange}
          required
          style={styles.input}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setInputFocused(false)}
          aria-label="Enter a long URL to shorten"
        />
        <button
          type="button"
          onClick={handlePaste}
          style={styles.pasteButton}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0277bd')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0288d1')}
          title="Paste from clipboard"
        >
          Paste
        </button>
        <button
          type="submit"
          disabled={loading}
          style={styles.submitButton}
          onMouseEnter={e => !loading && (e.currentTarget.style.backgroundColor = '#003d8f')}
          onMouseLeave={e => !loading && (e.currentTarget.style.backgroundColor = '#0053ba')}
        >
          {loading ? (
            <>
              <div style={styles.spinner} aria-label="Loading spinner"></div>
              Creating...
            </>
          ) : (
            'Make TinyURL!'
          )}
        </button>
      </form>

      {shortUrl && (
        <div style={{ marginTop: 30, textAlign: 'center' }}>
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.shortUrlText}
          >
            {shortUrl}
          </a>
          <button
            onClick={handleCopy}
            style={styles.copyButton}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0056b3')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#007bff')}
          >
            Copy
          </button>
          {copied && <span style={styles.copiedText}>Copied!</span>}
        </div>
      )}

      {error && (
        <div style={styles.errorText} aria-live="assertive">
          {error}
        </div>
      )}

      <footer style={styles.footer}>
        &copy; 2025 TinyURL Clone. All rights reserved.
      </footer>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
