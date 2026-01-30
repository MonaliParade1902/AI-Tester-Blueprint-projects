import React, { useState } from 'react';
import axios from 'axios';
import { Copy, Check, Download, RefreshCw } from 'lucide-react';
import './index.css';

const App: React.FC = () => {
  const [seleniumCode, setSeleniumCode] = useState<string>('');
  const [playwrightCode, setPlaywrightCode] = useState<string>('');
  const [isConverting, setIsConverting] = useState<boolean>(false);
  const [status, setStatus] = useState<string>('Ready');
  const [copied, setCopied] = useState<boolean>(false);
  const [metrics, setMetrics] = useState<any>(null);

  const handleConvert = async () => {
    if (!seleniumCode.trim()) return;

    setIsConverting(true);
    setStatus('Converting with CodeLlama via Ollama...');
    setMetrics(null);

    try {
      const response = await axios.post('http://localhost:8000/convert', {
        code: seleniumCode,
        model: 'codellama:13b'
      });

      setPlaywrightCode(response.data.converted_code);
      setMetrics(response.data.metrics);
      setStatus("Conversion successful!");
    } catch (error: any) {
      console.error(error);
      setStatus(`Error: ${error.response?.data?.detail || error.message}`);
    } finally {
      setIsConverting(false);
    }
  };

  const copyToClipboard = async () => {
    if (!playwrightCode) return;
    await navigator.clipboard.writeText(playwrightCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadFile = () => {
    if (!playwrightCode) return;
    const blob = new Blob([playwrightCode], { type: 'text/typescript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted_test.spec.ts';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setSeleniumCode('');
    setPlaywrightCode('');
    setMetrics(null);
    setStatus('Ready');
  };

  return (
    <div className="container">
      <header>
        <h1>Code Converter</h1>
        <p className="subtitle">Legacy Selenium Java to Modern Playwright TypeScript</p>
      </header>

      <div className="converter-grid">
        <div className="editor-wrapper">
          <div className="editor-header">
            <span className="label">Selenium Java</span>
            <div className="editor-header-actions">
              <button className="icon-button" title="Clear All" onClick={clearAll}>
                <RefreshCw size={18} />
              </button>
            </div>
          </div>
          <textarea
            value={seleniumCode}
            onChange={(e) => setSeleniumCode(e.target.value)}
            placeholder="// Paste your Selenium Java code here..."
            spellCheck={false}
          />
          <div className="status-bar">
            <span>Input Size: {seleniumCode.length} chars</span>
          </div>
        </div>

        <div className="editor-wrapper">
          <div className="editor-header">
            <span className="label">Playwright TypeScript</span>
            <div className="editor-header-actions">
              <button
                className="icon-button"
                title="Copy to Clipboard"
                onClick={copyToClipboard}
                disabled={!playwrightCode}
              >
                {copied ? <Check style={{ color: '#22c55e' }} size={18} /> : <Copy size={18} />}
              </button>
              <button
                className="icon-button"
                title="Download File"
                onClick={downloadFile}
                disabled={!playwrightCode}
              >
                <Download size={18} />
              </button>
            </div>
          </div>
          <textarea
            value={playwrightCode}
            readOnly
            placeholder="// Converted code will appear here..."
            spellCheck={false}
          />
          <div className="status-bar">
            <span>{status}</span>
          </div>
        </div>
      </div>

      {metrics && (
        <div className="metrics-panel">
          <div className="metric-item">
            <span className="metric-label">Lines</span>
            <span className="metric-value">{metrics.lines}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Await Calls</span>
            <span className="metric-value">{metrics.await_count}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Modern Locators</span>
            <span className="metric-value">{metrics.locators}</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Validation</span>
            {metrics.potential_issues.length > 0 ? (
              <span className="issues-badge">{metrics.potential_issues.length} Issues Found</span>
            ) : (
              <span className="success-badge">Clean Conversion</span>
            )}
          </div>
        </div>
      )}

      <div className="actions">
        <button onClick={handleConvert} disabled={isConverting || !seleniumCode.trim()}>
          {isConverting ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="loading-spinner"></div>
              <span>Processing...</span>
            </div>
          ) : (
            'Convert Code'
          )}
        </button>
      </div>
    </div>
  );
};

export default App;
