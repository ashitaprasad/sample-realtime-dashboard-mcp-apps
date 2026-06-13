/**
 * Shared Styles for UI components
 *
 * All CSS used by the sales UI templates, extracted from the
 * individual ui/ files into a single source of truth.
 */

// ---------------------------------------------------------------------------
// Shared color palette
// ---------------------------------------------------------------------------

export const CHART_COLORS = [
  '#0078d4', '#4ec9b0', '#ddb76f', '#f44747', '#c586c0',
  '#569cd6', '#d7ba7d', '#608b4e', '#ce9178', '#9cdcfe',
  '#b5cea8', '#d4d4d4', '#6a9955', '#dcdcaa',
];

// ---------------------------------------------------------------------------
// Base styles: variables, reset, buttons, toggles, spinner, status
// ---------------------------------------------------------------------------

export const baseStyles = `
    /* --- CSS Variables --- */
    :root {
      --bg: #1e1e1e;
      --surface: #252526;
      --surface2: #2d2d30;
      --border: #3c3c3c;
      --text: #cccccc;
      --muted: #858585;
      --accent: #0078d4;
      --accent-hover: #1c8ae6;
      --success: #4ec9b0;
      --warning: #ddb76f;
      --error: #f44747;
      --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --mono: 'SF Mono', Consolas, monospace;
    }
    @media (prefers-color-scheme: light) {
      :root {
        --bg: #ffffff;
        --surface: #f8f8f8;
        --surface2: #f0f0f0;
        --border: #e0e0e0;
        --text: #1e1e1e;
        --muted: #666666;
      }
    }

    /* --- Reset --- */
    * { margin: 0; padding: 0; box-sizing: border-box; }

    /* --- Primary button --- */
    button.btn-primary {
      padding: 6px 14px;
      font: inherit; font-size: 11px;
      border: none; border-radius: 4px;
      cursor: pointer; font-weight: 500;
      background: var(--accent); color: white;
      transition: background 0.2s;
    }
    button.btn-primary:hover { background: var(--accent-hover); }
    button.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

    /* --- Secondary button --- */
    button.btn-secondary {
      padding: 4px 10px;
      font: inherit; font-size: 10px;
      background: var(--surface2);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 3px;
      cursor: pointer;
    }
    button.btn-secondary:hover { background: var(--border); }

    /* --- Toggle group --- */
    .toggle-group {
      display: flex;
      border: 1px solid var(--border);
      border-radius: 4px;
      overflow: hidden;
      background: var(--surface);
    }
    .toggle-btn {
      flex: 1;
      padding: 5px 12px;
      font: inherit; font-size: 10px;
      border: none;
      background: transparent;
      color: var(--text);
      cursor: pointer;
      transition: all 0.2s;
    }
    .toggle-btn:hover { background: var(--surface2); }
    .toggle-btn.active { background: var(--accent); color: white; }
    .toggle-btn:not(:last-child) { border-right: 1px solid var(--border); }

    /* --- Loading spinner --- */
    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: var(--muted);
      font-size: 13px;
    }
    .loading-spinner {
      width: 20px; height: 20px;
      border: 2px solid var(--border);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-right: 8px;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    /* --- Status text --- */
    .status {
      font-size: 10px; color: var(--muted);
      text-align: center;
    }
    .status.success { color: var(--success); }
    .status.error   { color: var(--error); }

    /* --- Common layout --- */
    body {
      font-family: var(--font);
      background: var(--bg);
      color: var(--text);
      display: flex;
      flex-direction: column;
    }
    .header {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    .title {
      font-weight: 600;
      display: flex;
      align-items: center;
    }
    .subtitle {
      font-size: 10px;
      color: var(--muted);
    }
`;

/** realtime-dashboard.ts */
export const realtimeDashboardStyles = `
    body {
      font: 11px/1.4 var(--font);
      display: flex;
      flex-direction: column;
      padding: 8px;
      gap: 8px;
      overflow-x: hidden;
    }

    /* ---- Header ---- */
    .db-header {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
      padding-bottom: 6px;
      border-bottom: 1px solid var(--border);
    }
    .db-title-group {
      flex: 1;
      min-width: 0;
    }
    .db-title {
      font-size: 12px;
      font-weight: 600;
    }
    .db-meta {
      font-size: 9px;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .db-meta.error {
      color: var(--error);
    }
    .live-badge {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 9px;
      font-weight: 700;
      color: var(--success);
      letter-spacing: 0.5px;
      flex-shrink: 0;
    }
    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--success);
      animation: livepulse 1.5s ease-in-out infinite;
    }
    @keyframes livepulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.7); }
    }
    .db-clock {
      font-family: var(--mono);
      font-size: 10px;
      color: var(--muted);
      flex-shrink: 0;
    }
    .db-controls {
      display: flex;
      gap: 4px;
      flex-shrink: 0;
      align-items: center;
    }
    .db-controls select {
      padding: 3px 6px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 3px;
      color: var(--text);
      font: inherit;
      font-size: 10px;
      cursor: pointer;
    }
    .db-controls select:focus { outline: none; border-color: var(--accent); }
    .db-control-btn {
      padding: 4px 8px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 3px;
      color: var(--text);
      font: inherit;
      font-size: 9px;
      cursor: pointer;
      transition: background 0.2s, border-color 0.2s, color 0.2s;
    }
    .db-control-btn:hover {
      background: var(--surface2);
      border-color: var(--accent);
    }
    .db-control-btn.active {
      background: color-mix(in srgb, var(--warning) 15%, transparent);
      border-color: var(--warning);
      color: var(--warning);
    }

    /* ---- KPI strip ---- */
    .kpi-strip {
      display: flex;
      gap: 6px;
      flex-shrink: 0;
    }
    .kpi-card {
      flex: 1;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 7px 8px 5px;
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
    }
    .kpi-label {
      font-size: 8px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.4px;
      font-weight: 600;
    }
    .kpi-value {
      font-size: 15px;
      font-weight: 700;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: color 0.4s;
      line-height: 1.2;
    }
    .kpi-value.flash-up { color: var(--success); }
    .kpi-value.flash-down { color: var(--error); }
    .kpi-delta {
      font-size: 9px;
      font-weight: 600;
      line-height: 1.2;
    }
    .kpi-delta.up { color: var(--success); }
    .kpi-delta.down { color: var(--error); }
    .kpi-delta.neutral { color: var(--muted); }
    .sparkline {
      width: 100%;
      height: 22px;
      margin-top: 3px;
    }

    /* ---- Main layout ---- */
    .db-main {
      display: flex;
      gap: 8px;
      min-height: 0;
    }
    .db-chart-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .db-feed-section {
      width: 210px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .db-section-title {
      font-size: 9px;
      font-weight: 600;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    .db-chart-toolbar {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .chip-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
    }
    .chip-summary {
      font-size: 9px;
      color: var(--muted);
    }
    .chip-actions {
      display: flex;
      gap: 4px;
      align-items: center;
    }
    .chip-link {
      padding: 0;
      border: none;
      background: transparent;
      color: var(--accent);
      font: inherit;
      font-size: 9px;
      cursor: pointer;
    }
    .chip-link:hover {
      text-decoration: underline;
    }
    .state-chip-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .state-chip {
      padding: 3px 7px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      color: var(--muted);
      font: inherit;
      font-size: 9px;
      cursor: pointer;
      transition: background 0.2s, color 0.2s, border-color 0.2s;
    }
    .state-chip:hover {
      border-color: var(--accent);
      color: var(--text);
    }
    .state-chip.active {
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      border-color: var(--accent);
      color: var(--text);
    }
    .chart-empty {
      position: absolute;
      inset: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      color: var(--muted);
      text-align: center;
      padding: 12px;
      border: 1px dashed var(--border);
      border-radius: 4px;
      background: color-mix(in srgb, var(--surface2) 35%, transparent);
    }
    .chart-empty.hidden {
      display: none;
    }
    .chart-wrap {
      flex: 1;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 8px;
      position: relative;
      height: 260px;
    }
    .chart-wrap canvas {
      width: 100% !important;
      height: 100% !important;
    }

    /* ---- Activity feed ---- */
    .feed {
      flex: 1;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      overflow-y: auto;
      overflow-x: hidden;
      max-height: 500px;
      display: flex;
      flex-direction: column;
    }
    .feed-item {
      padding: 5px 8px;
      border-bottom: 1px solid var(--border);
      animation: feedslide 0.25s ease-out;
      flex-shrink: 0;
    }
    .feed-item:last-child { border-bottom: none; }
    @keyframes feedslide {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .feed-row {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .feed-badge {
      font-size: 8px;
      padding: 1px 4px;
      border-radius: 2px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .feed-badge.order      { background: #0078d422; color: #4fa3e3; }
    .feed-badge.conversion { background: #4ec9b022; color: #4ec9b0; }
    .feed-badge.return     { background: #f4474722; color: #f47070; }
    .feed-badge.customer   { background: #c586c022; color: #c586c0; }
    .feed-badge.high-value { background: #ddb76f22; color: #ddb76f; }
    .feed-city {
      font-size: 9px;
      color: var(--text);
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .feed-amount {
      margin-left: auto;
      font-size: 9px;
      font-weight: 600;
      color: var(--text);
      flex-shrink: 0;
    }
    .feed-time {
      font-size: 8px;
      color: var(--muted);
      font-family: var(--mono);
      margin-top: 1px;
    }

    @media (max-width: 720px) {
      .db-header {
        flex-wrap: wrap;
        align-items: flex-start;
      }
      .db-controls {
        width: 100%;
        flex-wrap: wrap;
      }
      .db-controls select {
        flex: 1;
      }
      .db-control-btn {
        flex: 1 1 calc(50% - 2px);
      }
      .kpi-strip {
        flex-wrap: wrap;
      }
      .kpi-card {
        flex: 1 1 calc(50% - 3px);
      }
      .db-main {
        flex-direction: column;
      }
      .db-feed-section {
        width: 100%;
      }
      .chart-wrap,
      .feed {
        height: 220px;
      }
    }`;

