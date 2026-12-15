import React from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Supabase proje bilgilerinizi buraya yapıştırın
const SUPABASE_URL = 'https://trwuhzwgoahjhlgwsswp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_zX75HDN1w1m2358bm9mH-g_Jb8PMuXb';

const GAME_HTML = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="color-scheme" content="dark" />
  <title>Neon Refleks</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Orbitron:wght@600;700;900&display=swap" rel="stylesheet" />
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <style>
    :root {
      color-scheme: dark;
      --bg-void: #05070e;
      --bg-surface: #0b1020;
      --bg-card: rgba(12, 18, 36, 0.88);
      --border-dim: rgba(0, 245, 212, 0.22);
      --border-bright: rgba(0, 245, 212, 0.58);
      --text-primary: #eef6ff;
      --text-muted: #8ea2c8;
      --neon-cyan: #00f5d4;
      --neon-magenta: #ff2a85;
      --neon-lime: #c8ff00;
      --neon-amber: #ffb703;
      --neon-danger: #ff335c;
      --gold: #ffd166;
      --silver: #cbd5e1;
      --bronze: #f4a261;
      --font-display: 'Orbitron', 'Segoe UI', system-ui, sans-serif;
      --font-ui: 'Chakra Petch', 'Segoe UI', system-ui, sans-serif;
      --scrollbar-track: #0b1020;
      --scrollbar-thumb: rgba(0, 245, 212, 0.35);
      scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
    }

    @supports not (scrollbar-color: auto) {
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: var(--scrollbar-track);
      }
      ::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb);
        border-radius: 999px;
      }
    }

    *, *::before, *::after {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background-color: var(--bg-void);
      color: var(--text-primary);
      font-family: var(--font-ui);
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: manipulation;
    }

    /* Ambient Cyber-Grid Backdrop */
    .app-shell {
      position: relative;
      width: 100%;
      height: 100vh;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      background:
        radial-gradient(circle at 18% 12%, rgba(0, 245, 212, 0.13), transparent 44%),
        radial-gradient(circle at 86% 84%, rgba(255, 42, 133, 0.14), transparent 46%),
        linear-gradient(180deg, #060914 0%, #05070e 60%, #080b18 100%);
      overflow: hidden;
    }

    .app-shell::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(0, 245, 212, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 245, 212, 0.045) 1px, transparent 1px);
      background-size: 32px 32px;
      mask-image: radial-gradient(ellipse at center, black 45%, transparent 92%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 45%, transparent 92%);
      pointer-events: none;
      z-index: 0;
    }

    /* Penalty Red Vignette */
    .penalty-flash {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 60;
      opacity: 0;
      background: radial-gradient(circle at center, transparent 42%, rgba(255, 51, 92, 0.55) 100%);
      border: 3px solid rgba(255, 51, 92, 0.85);
      transition: opacity 0.22s ease-out;
    }

    .penalty-flash.active {
      opacity: 1;
      transition: none;
    }

    .shake {
      animation: arenaShake 0.22s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
    }

    @keyframes arenaShake {
      0%, 100% { transform: translate3d(0, 0, 0); }
      20% { transform: translate3d(-5px, 2px, 0); }
      45% { transform: translate3d(5px, -2px, 0); }
      70% { transform: translate3d(-3px, 1px, 0); }
    }

    /* Top Telemetry HUD */
    .hud {
      position: relative;
      z-index: 10;
      padding: 12px 14px 10px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: linear-gradient(180deg, rgba(5, 7, 14, 0.94) 0%, rgba(5, 7, 14, 0.62) 100%);
      border-bottom: 1px solid var(--border-dim);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      flex-shrink: 0;
    }

    .hud-row {
      display: grid;
      grid-template-columns: 1fr 1fr auto;
      gap: 10px;
      align-items: stretch;
    }

    .stat-box {
      position: relative;
      background: rgba(11, 16, 32, 0.85);
      border: 1px solid var(--border-dim);
      border-radius: 12px;
      padding: 8px 12px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      overflow: hidden;
    }

    .stat-box::after {
      content: "";
      position: absolute;
      inset-inline-start: 0;
      top: 0;
      bottom: 0;
      width: 3px;
      background: var(--neon-cyan);
      box-shadow: 0 0 10px var(--neon-cyan);
    }

    .stat-box.timer-box::after {
      background: var(--neon-amber);
      box-shadow: 0 0 10px var(--neon-amber);
    }

    .stat-box.timer-box.urgent {
      border-color: rgba(255, 51, 92, 0.72);
      animation: urgentPulse 0.6s infinite alternate;
    }

    .stat-box.timer-box.urgent::after {
      background: var(--neon-danger);
      box-shadow: 0 0 12px var(--neon-danger);
    }

    @keyframes urgentPulse {
      from { box-shadow: inset 0 0 12px rgba(255, 51, 92, 0.14); }
      to { box-shadow: inset 0 0 22px rgba(255, 51, 92, 0.35); }
    }

    .stat-label {
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--text-muted);
      font-weight: 600;
      line-height: 1.2;
    }

    .stat-value-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin-top: 2px;
    }

    .stat-value {
      font-family: var(--font-display);
      font-size: 1.45rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      font-variant-numeric: tabular-nums;
      color: var(--text-primary);
      line-height: 1.1;
    }

    .stat-value.cyan {
      color: var(--neon-cyan);
      text-shadow: 0 0 12px rgba(0, 245, 212, 0.45);
    }

    .stat-value.urgent-text {
      color: var(--neon-danger);
      text-shadow: 0 0 14px rgba(255, 51, 92, 0.6);
    }

    .combo-pill {
      font-family: var(--font-display);
      font-size: 0.7rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(200, 255, 0, 0.14);
      border: 1px solid rgba(200, 255, 0, 0.5);
      color: var(--neon-lime);
      opacity: 0;
      transform: scale(0.8);
      transition: opacity 0.16s ease, transform 0.16s ease;
    }

    .combo-pill.visible {
      opacity: 1;
      transform: scale(1);
    }

    .sound-btn {
      width: 48px;
      min-height: 48px;
      border-radius: 12px;
      border: 1px solid var(--border-dim);
      background: rgba(11, 16, 32, 0.85);
      color: var(--neon-cyan);
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: border-color 0.15s, background 0.15s, transform 0.1s;
    }

    .sound-btn:active {
      transform: scale(0.94);
    }

    .sound-btn[aria-pressed="false"] {
      color: var(--text-muted);
      border-color: rgba(142, 162, 200, 0.22);
    }

    .sound-btn:focus-visible,
    .btn:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--neon-cyan);
      outline-offset: 2px;
    }

    /* Depleting Time Bar */
    .time-track {
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.07);
      border-radius: 999px;
      overflow: hidden;
    }

    .time-fill {
      height: 100%;
      width: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--neon-cyan), var(--neon-lime));
      box-shadow: 0 0 12px rgba(0, 245, 212, 0.65);
      transform-origin: left center;
      will-change: transform;
    }

    .time-fill.warn {
      background: linear-gradient(90deg, var(--neon-amber), #ff6b35);
      box-shadow: 0 0 12px rgba(255, 183, 3, 0.65);
    }

    .time-fill.danger {
      background: linear-gradient(90deg, var(--neon-danger), var(--neon-magenta));
      box-shadow: 0 0 14px rgba(255, 51, 92, 0.8);
    }

    /* Playable Arena */
    .arena {
      position: relative;
      flex: 1;
      width: 100%;
      overflow: hidden;
      z-index: 2;
      touch-action: none;
    }

    .arena-hint {
      position: absolute;
      inset-inline: 16px;
      bottom: 14px;
      text-align: center;
      font-size: 0.76rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(142, 162, 200, 0.52);
      pointer-events: none;
    }

    /* Neon Target */
    .target {
      position: absolute;
      border: none;
      padding: 0;
      margin: 0;
      background: transparent;
      border-radius: 50%;
      cursor: pointer;
      touch-action: none;
      display: grid;
      place-items: center;
      transform: translate(-50%, -50%) scale(0.2);
      animation: targetSpawn 0.16s cubic-bezier(0.22, 1.32, 0.36, 1) forwards;
      will-change: transform;
    }

    @keyframes targetSpawn {
      from {
        transform: translate(-50%, -50%) scale(0.2);
        opacity: 0.25;
      }
      to {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
    }

    .target-ring {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2.5px dashed var(--target-color, var(--neon-cyan));
      box-shadow:
        0 0 18px var(--target-glow, rgba(0, 245, 212, 0.65)),
        inset 0 0 14px var(--target-glow, rgba(0, 245, 212, 0.35));
      animation: spinReticle 3.2s linear infinite;
      pointer-events: none;
    }

    .target-core {
      width: 62%;
      height: 62%;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #ffffff 0%, var(--target-color, var(--neon-cyan)) 48%, rgba(5, 7, 14, 0.85) 100%);
      box-shadow:
        0 0 22px var(--target-color, var(--neon-cyan)),
        0 0 42px var(--target-glow, rgba(0, 245, 212, 0.45));
      pointer-events: none;
    }

    @keyframes spinReticle {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    /* Visual Effects */
    .ripple {
      position: absolute;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 2.5px solid var(--fx-color, var(--neon-cyan));
      transform: translate(-50%, -50%) scale(0.6);
      pointer-events: none;
      animation: rippleOut 0.38s ease-out forwards;
    }

    @keyframes rippleOut {
      to {
        transform: translate(-50%, -50%) scale(4.1);
        opacity: 0;
      }
    }

    .spark {
      position: absolute;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--fx-color, var(--neon-cyan));
      box-shadow: 0 0 8px var(--fx-color, var(--neon-cyan));
      transform: translate(-50%, -50%);
      pointer-events: none;
      animation: sparkFly 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes sparkFly {
      to {
        transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.1);
        opacity: 0;
      }
    }

    .float-tag {
      position: absolute;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 1rem;
      letter-spacing: 0.04em;
      pointer-events: none;
      transform: translate(-50%, -50%);
      text-shadow: 0 0 12px currentColor;
      animation: floatUp 0.58s ease-out forwards;
      z-index: 15;
    }

    @keyframes floatUp {
      0% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(0.85);
      }
      100% {
        opacity: 0;
        transform: translate(-50%, calc(-50% - 44px)) scale(1.12);
      }
    }

    /* Overlays (Start / Game Over / Leaderboard) */
    .overlay {
      position: fixed;
      inset: 0;
      z-index: 30;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 18px 14px 26px;
      background: rgba(5, 7, 14, 0.84);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }

    .overlay[hidden] {
      display: none;
    }

    .panel {
      width: 100%;
      max-width: 440px;
      margin: auto 0;
      background: var(--bg-card);
      border: 1px solid var(--border-bright);
      border-radius: 20px;
      padding: 22px 18px;
      box-shadow:
        0 20px 50px rgba(0, 0, 0, 0.65),
        0 0 36px rgba(0, 245, 212, 0.12);
      position: relative;
      animation: panelEnter 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    @keyframes panelEnter {
      from { opacity: 0; transform: translateY(14px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .brand-kicker {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--neon-cyan);
      background: rgba(0, 245, 212, 0.1);
      border: 1px solid rgba(0, 245, 212, 0.35);
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    .kicker-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--neon-cyan);
      box-shadow: 0 0 8px var(--neon-cyan);
    }

    h1, h2 {
      margin: 0;
      font-family: var(--font-display);
      letter-spacing: 0.04em;
      line-height: 1.15;
    }

    .title-main {
      font-size: clamp(1.75rem, 7vw, 2.3rem);
      font-weight: 900;
      background: linear-gradient(120deg, #ffffff 10%, var(--neon-cyan) 55%, var(--neon-magenta) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      margin-bottom: 8px;
    }

    .subtitle {
      margin: 0 0 18px;
      color: var(--text-muted);
      font-size: 0.94rem;
      line-height: 1.48;
    }

    .rules-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 18px;
    }

    .rule-card {
      background: rgba(5, 7, 14, 0.66);
      border: 1px solid rgba(142, 162, 200, 0.18);
      border-radius: 14px;
      padding: 11px 12px;
    }

    .rule-tag {
      font-family: var(--font-display);
      font-size: 0.85rem;
      font-weight: 700;
      margin-bottom: 4px;
      display: block;
    }

    .rule-tag.hit { color: var(--neon-cyan); }
    .rule-tag.miss { color: var(--neon-danger); }
    .rule-tag.time { color: var(--neon-amber); }
    .rule-tag.combo { color: var(--neon-lime); }

    .rule-desc {
      margin: 0;
      font-size: 0.8rem;
      color: var(--text-muted);
      line-height: 1.35;
    }

    /* Buttons */
    .btn {
      width: 100%;
      min-height: 50px;
      border-radius: 14px;
      border: none;
      font-family: var(--font-display);
      font-size: 0.96rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 18px;
      transition: transform 0.12s ease, box-shadow 0.18s ease, opacity 0.18s ease;
    }

    .btn:active:not(:disabled) {
      transform: scale(0.97);
    }

    .btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--neon-cyan) 0%, #00b8d4 100%);
      color: #041018;
      box-shadow: 0 8px 24px rgba(0, 245, 212, 0.35);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
      border: 1px solid var(--border-dim);
    }

    .btn-stack {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* End Screen Score Summary */
    .result-hero {
      text-align: center;
      padding: 14px 12px;
      border-radius: 16px;
      background: linear-gradient(180deg, rgba(0, 245, 212, 0.12) 0%, rgba(255, 42, 133, 0.08) 100%);
      border: 1px solid rgba(0, 245, 212, 0.3);
      margin-bottom: 14px;
    }

    .result-score {
      font-family: var(--font-display);
      font-size: 2.6rem;
      font-weight: 900;
      color: var(--neon-cyan);
      text-shadow: 0 0 22px rgba(0, 245, 212, 0.55);
      font-variant-numeric: tabular-nums;
      line-height: 1.05;
      margin: 4px 0;
    }

    .result-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-top: 12px;
      padding-top: 10px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .metric-val {
      font-family: var(--font-display);
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--text-primary);
      font-variant-numeric: tabular-nums;
    }

    .metric-lbl {
      font-size: 0.68rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    /* Score Save Form */
    .score-form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 16px;
    }

    .field-label {
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: var(--text-primary);
    }

    .input-row {
      display: flex;
      gap: 8px;
    }

    .name-input {
      flex: 1;
      min-width: 0;
      min-height: 48px;
      padding: 10px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-dim);
      background: rgba(5, 7, 14, 0.9);
      color: var(--text-primary);
      font: inherit;
      font-size: max(1rem, 1em);
      transition: border-color 0.15s, box-shadow 0.15s;
    }

    .name-input::placeholder {
      color: rgba(142, 162, 200, 0.55);
    }

    .name-input:user-invalid,
    .name-input[aria-invalid="true"] {
      border-color: var(--neon-danger);
      box-shadow: 0 0 0 2px rgba(255, 51, 92, 0.2);
    }

    .save-btn {
      width: auto;
      flex-shrink: 0;
      padding-inline: 16px;
      font-size: 0.82rem;
    }

    .form-status {
      min-height: 1.25em;
      font-size: 0.8rem;
      color: var(--text-muted);
      margin: 0;
    }

    .form-status.ok { color: var(--neon-lime); }
    .form-status.err { color: var(--neon-danger); }

    /* Leaderboard */
    .board-section {
      background: rgba(5, 7, 14, 0.72);
      border: 1px solid rgba(142, 162, 200, 0.18);
      border-radius: 14px;
      padding: 12px;
      margin-bottom: 14px;
    }

    .board-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }

    .board-title {
      font-family: var(--font-display);
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--neon-cyan);
    }

    .mode-badge {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(0, 245, 212, 0.12);
      color: var(--neon-cyan);
      border: 1px solid rgba(0, 245, 212, 0.35);
    }

    .mode-badge.demo {
      background: rgba(255, 183, 3, 0.12);
      color: var(--neon-amber);
      border-color: rgba(255, 183, 3, 0.4);
    }

    .board-note {
      margin: 0 0 8px;
      font-size: 0.75rem;
      line-height: 1.4;
      color: var(--neon-amber);
      background: rgba(255, 183, 3, 0.08);
      border: 1px solid rgba(255, 183, 3, 0.25);
      border-radius: 10px;
      padding: 7px 10px;
    }

    .board-note[hidden] {
      display: none;
    }

    .board-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
      max-height: 228px;
      overflow-y: auto;
    }

    .board-item {
      display: grid;
      grid-template-columns: 32px 1fr auto;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      border-radius: 10px;
      background: rgba(15, 23, 46, 0.65);
      border: 1px solid transparent;
      font-size: 0.88rem;
    }

    .board-item.highlight {
      border-color: rgba(0, 245, 212, 0.65);
      background: rgba(0, 245, 212, 0.12);
    }

    .rank-badge {
      font-family: var(--font-display);
      font-size: 0.78rem;
      font-weight: 800;
      text-align: center;
      color: var(--text-muted);
    }

    .rank-1 { color: var(--gold); text-shadow: 0 0 10px rgba(255, 209, 102, 0.6); }
    .rank-2 { color: var(--silver); }
    .rank-3 { color: var(--bronze); }

    .player-name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
      color: var(--text-primary);
    }

    .player-score {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 0.9rem;
      color: var(--neon-cyan);
      font-variant-numeric: tabular-nums;
    }

    .board-empty {
      text-align: center;
      padding: 16px 8px;
      color: var(--text-muted);
      font-size: 0.84rem;
    }
  </style>
</head>
<body>
  <div class="app-shell" id="app-shell">
    <div class="penalty-flash" id="penalty-flash" aria-hidden="true"></div>

    <!-- Top Telemetry HUD -->
    <header class="hud">
      <div class="hud-row">
        <div class="stat-box">
          <span class="stat-label">Skor</span>
          <div class="stat-value-row">
            <span class="stat-value cyan" id="hud-score">0</span>
            <span class="combo-pill" id="hud-combo">x2</span>
          </div>
        </div>

        <div class="stat-box timer-box" id="timer-box">
          <span class="stat-label">Kalan Süre</span>
          <div class="stat-value-row">
            <span class="stat-value" id="hud-time">20.0</span>
            <span class="stat-label">sn</span>
          </div>
        </div>

        <button
          type="button"
          class="sound-btn"
          id="sound-toggle"
          aria-pressed="true"
          aria-label="Ses efektlerini aç veya kapat"
          title="Ses Efektleri"
        >
          <svg id="sound-icon-on" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
          <svg id="sound-icon-off" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        </button>
      </div>

      <div class="time-track" aria-hidden="true">
        <div class="time-fill" id="time-fill"></div>
      </div>
    </header>

    <!-- Playable Reflex Arena -->
    <main class="arena" id="arena" aria-label="Oyun alanı">
      <div class="arena-hint" id="arena-hint">Neon hedeflere dokun • Boş alana basma (-1 sn)</div>
    </main>

    <!-- Start Overlay -->
    <section class="overlay" id="start-overlay" aria-labelledby="start-title">
      <div class="panel">
        <span class="brand-kicker"><span class="kicker-dot"></span>20 Saniyelik Refleks Arena</span>
        <h1 class="title-main" id="start-title">NEON REFLEKS</h1>
        <p class="subtitle">
          Ekranda beliren neon hedefleri olabildiğince hızlı yakala. Boş alana dokunursan süren 1 saniye kısalır!
        </p>

        <div class="rules-grid">
          <div class="rule-card">
            <span class="rule-tag hit">+10 PUAN</span>
            <p class="rule-desc">Her neon hedef isabeti puan kazandırır.</p>
          </div>
          <div class="rule-card">
            <span class="rule-tag miss">-1.0 SN CEZA</span>
            <p class="rule-desc">Yanlış yere basmak süreyi 1 saniye azaltır.</p>
          </div>
          <div class="rule-card">
            <span class="rule-tag combo">SERİ BONUSU</span>
            <p class="rule-desc">Üst üste 5+ isabette puan çarpanı artar.</p>
          </div>
          <div class="rule-card">
            <span class="rule-tag time">EN İYİ 10</span>
            <p class="rule-desc">Süre bitince adını yaz, liderliğe gir.</p>
          </div>
        </div>

        <div class="btn-stack">
          <button type="button" class="btn btn-primary" id="start-btn">Oyuna Başla</button>
          <button type="button" class="btn btn-secondary" id="open-board-btn">En İyi 10 Skor</button>
        </div>
      </div>
    </section>

    <!-- Game Over & Leaderboard Overlay -->
    <section class="overlay" id="end-overlay" aria-labelledby="end-title" hidden>
      <div class="panel">
        <div id="result-block">
          <span class="brand-kicker"><span class="kicker-dot"></span>Tur Tamamlandı</span>
          <h2 id="end-title" style="font-size: 1.25rem; margin-bottom: 10px;">Süre Doldu!</h2>

          <div class="result-hero">
            <div class="stat-label">Toplam Skorun</div>
            <div class="result-score" id="final-score">0</div>
            <div class="result-metrics">
              <div>
                <div class="metric-val" id="metric-hits">0</div>
                <div class="metric-lbl">İsabet</div>
              </div>
              <div>
                <div class="metric-val" id="metric-misses">0</div>
                <div class="metric-lbl">Hata (-1s)</div>
              </div>
              <div>
                <div class="metric-val" id="metric-accuracy">0%</div>
                <div class="metric-lbl">Doğruluk</div>
              </div>
            </div>
          </div>

          <form class="score-form" id="score-form" novalidate>
            <label class="field-label" for="player-name">Oyuncu Adı (2–20 karakter)</label>
            <div class="input-row">
              <input
                type="text"
                id="player-name"
                name="oyuncu_adi"
                class="name-input"
                placeholder="Örn: NeonAvci"
                minlength="2"
                maxlength="20"
                required
                autocomplete="nickname"
                autocorrect="off"
                autocapitalize="words"
                spellcheck="false"
                enterkeyhint="done"
                aria-describedby="form-status"
              />
              <button type="submit" class="btn btn-primary save-btn" id="save-btn">Kaydet</button>
            </div>
            <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>

        <div class="board-section">
          <div class="board-header">
            <span class="board-title">En İyi 10 Skor</span>
            <span class="mode-badge" id="mode-badge">Supabase</span>
          </div>
          <p class="board-note" id="board-note" hidden></p>
          <ol class="board-list" id="board-list"></ol>
        </div>

        <div class="btn-stack">
          <button type="button" class="btn btn-primary" id="replay-btn">Tekrar Oyna</button>
          <button type="button" class="btn btn-secondary" id="back-menu-btn">Ana Menü</button>
        </div>
      </div>
    </section>
  </div>

  <script>
    (function () {
      'use strict';

      const CONFIG = {
        supabaseUrl: ${JSON.stringify(SUPABASE_URL)},
        supabaseKey: ${JSON.stringify(SUPABASE_KEY)},
        gameDuration: 20,
        missPenalty: 1,
        basePoints: 10,
        localStorageKey: 'neon_refleks_local_scores_v1'
      };

      const TARGET_PALETTES = [
        { color: '#00f5d4', glow: 'rgba(0, 245, 212, 0.65)' },
        { color: '#ff2a85', glow: 'rgba(255, 42, 133, 0.65)' },
        { color: '#c8ff00', glow: 'rgba(200, 255, 0, 0.62)' },
        { color: '#ffb703', glow: 'rgba(255, 183, 3, 0.65)' },
        { color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.65)' }
      ];

      // DOM References
      const appShell = document.getElementById('app-shell');
      const penaltyFlash = document.getElementById('penalty-flash');
      const arena = document.getElementById('arena');
      const hudScore = document.getElementById('hud-score');
      const hudCombo = document.getElementById('hud-combo');
      const hudTime = document.getElementById('hud-time');
      const timerBox = document.getElementById('timer-box');
      const timeFill = document.getElementById('time-fill');
      const soundToggle = document.getElementById('sound-toggle');
      const soundIconOn = document.getElementById('sound-icon-on');
      const soundIconOff = document.getElementById('sound-icon-off');

      const startOverlay = document.getElementById('start-overlay');
      const endOverlay = document.getElementById('end-overlay');
      const resultBlock = document.getElementById('result-block');

      const startBtn = document.getElementById('start-btn');
      const openBoardBtn = document.getElementById('open-board-btn');
      const replayBtn = document.getElementById('replay-btn');
      const backMenuBtn = document.getElementById('back-menu-btn');

      const finalScoreEl = document.getElementById('final-score');
      const metricHitsEl = document.getElementById('metric-hits');
      const metricMissesEl = document.getElementById('metric-misses');
      const metricAccuracyEl = document.getElementById('metric-accuracy');

      const scoreForm = document.getElementById('score-form');
      const playerNameInput = document.getElementById('player-name');
      const saveBtn = document.getElementById('save-btn');
      const formStatus = document.getElementById('form-status');

      const modeBadge = document.getElementById('mode-badge');
      const boardNote = document.getElementById('board-note');
      const boardList = document.getElementById('board-list');

      // Supabase Setup (only select & insert)
      const isSupabaseConfigured =
        Boolean(CONFIG.supabaseUrl) &&
        Boolean(CONFIG.supabaseKey) &&
        CONFIG.supabaseUrl !== 'BURAYA_URL' &&
        CONFIG.supabaseKey !== 'BURAYA_KEY' &&
        CONFIG.supabaseUrl.startsWith('http');

      let supabaseClient = null;
      if (isSupabaseConfigured && window.supabase && typeof window.supabase.createClient === 'function') {
        try {
          supabaseClient = window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey);
        } catch (err) {
          supabaseClient = null;
        }
      }

      // Web Audio Synthesizer (zero external assets)
      let audioCtx = null;
      let soundEnabled = true;

      function ensureAudio() {
        if (!soundEnabled) return null;
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
          audioCtx.resume().catch(function () {});
        }
        return audioCtx;
      }

      function playTone(freq, duration, type, volume, slideTo) {
        const ctx = ensureAudio();
        if (!ctx) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(freq, now);
          if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
          }
          gain.gain.setValueAtTime(volume || 0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + duration);
        } catch (e) {}
      }

      function sfxHit(streak) {
        const base = Math.min(480 + streak * 32, 980);
        playTone(base, 0.11, 'triangle', 0.1, base * 1.35);
      }

      function sfxMiss() {
        playTone(170, 0.16, 'sawtooth', 0.09, 95);
      }

      function sfxGameOver() {
        playTone(523.25, 0.14, 'triangle', 0.09);
        setTimeout(function () { playTone(659.25, 0.14, 'triangle', 0.09); }, 110);
        setTimeout(function () { playTone(783.99, 0.24, 'triangle', 0.1); }, 220);
      }

      soundToggle.addEventListener('click', function () {
        soundEnabled = !soundEnabled;
        soundToggle.setAttribute('aria-pressed', String(soundEnabled));
        soundIconOn.hidden = !soundEnabled;
        soundIconOff.hidden = soundEnabled;
        if (soundEnabled) playTone(620, 0.08, 'sine', 0.06);
      });

      // Game State
      const state = {
        playing: false,
        score: 0,
        hits: 0,
        misses: 0,
        streak: 0,
        timeLeft: CONFIG.gameDuration,
        lastFrameTime: 0,
        rafId: 0,
        activeTarget: null,
        lastX: null,
        lastY: null,
        scoreSaved: false,
        lastSavedRecord: null
      };

      function getMultiplier(streak) {
        if (streak >= 12) return 3;
        if (streak >= 5) return 2;
        return 1;
      }

      function updateHud() {
        hudScore.textContent = String(state.score);
        hudTime.textContent = Math.max(0, state.timeLeft).toFixed(1);

        const mult = getMultiplier(state.streak);
        if (mult > 1) {
          hudCombo.textContent = 'x' + mult + ' SERİ';
          hudCombo.classList.add('visible');
        } else {
          hudCombo.classList.remove('visible');
        }

        const ratio = Math.max(0, Math.min(1, state.timeLeft / CONFIG.gameDuration));
        timeFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

        timeFill.classList.remove('warn', 'danger');
        timerBox.classList.remove('urgent');
        hudTime.classList.remove('urgent-text');

        if (state.timeLeft <= 5 && state.playing) {
          timeFill.classList.add('danger');
          timerBox.classList.add('urgent');
          hudTime.classList.add('urgent-text');
        } else if (state.timeLeft <= 10 && state.playing) {
          timeFill.classList.add('warn');
        }
      }

      function clearArenaTargets() {
        const existing = arena.querySelectorAll('.target');
        existing.forEach(function (node) { node.remove(); });
        state.activeTarget = null;
      }

      function spawnBurst(x, y, color) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.setProperty('--fx-color', color);
        arena.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 400);

        for (let i = 0; i < 7; i++) {
          const spark = document.createElement('span');
          spark.className = 'spark';
          const angle = (Math.PI * 2 * i) / 7 + (Math.random() * 0.5 - 0.25);
          const dist = 28 + Math.random() * 34;
          spark.style.left = x + 'px';
          spark.style.top = y + 'px';
          spark.style.setProperty('--fx-color', color);
          spark.style.setProperty('--dx', (Math.cos(angle) * dist).toFixed(1) + 'px');
          spark.style.setProperty('--dy', (Math.sin(angle) * dist).toFixed(1) + 'px');
          arena.appendChild(spark);
          setTimeout(function () { spark.remove(); }, 450);
        }
      }

      function spawnFloatText(x, y, text, color) {
        const tag = document.createElement('span');
        tag.className = 'float-tag';
        tag.textContent = text;
        tag.style.left = x + 'px';
        tag.style.top = y + 'px';
        tag.style.color = color;
        arena.appendChild(tag);
        setTimeout(function () { tag.remove(); }, 600);
      }

      function triggerPenaltyVisual(x, y) {
        penaltyFlash.classList.remove('active');
        void penaltyFlash.offsetWidth;
        penaltyFlash.classList.add('active');
        setTimeout(function () { penaltyFlash.classList.remove('active'); }, 180);

        appShell.classList.remove('shake');
        void appShell.offsetWidth;
        appShell.classList.add('shake');

        spawnFloatText(x, y, '-1.0 sn', '#ff335c');
      }

      function spawnTarget() {
        if (!state.playing) return;
        clearArenaTargets();

        const rect = arena.getBoundingClientRect();
        const width = rect.width || window.innerWidth;
        const height = rect.height || (window.innerHeight - 100);

        // Scale target gently as hits increase, keeping it comfortably tappable on mobile
        const size = Math.max(58, Math.round(74 - Math.min(state.hits, 16) * 0.85));
        const margin = Math.ceil(size / 2) + 16;
        const bottomSafe = margin + 22;

        const minX = margin;
        const maxX = Math.max(minX + 10, width - margin);
        const minY = margin;
        const maxY = Math.max(minY + 10, height - bottomSafe);

        let x = minX + Math.random() * (maxX - minX);
        let y = minY + Math.random() * (maxY - minY);

        // Keep new target noticeably away from previous position
        if (state.lastX !== null && state.lastY !== null) {
          for (let attempt = 0; attempt < 8; attempt++) {
            const dx = x - state.lastX;
            const dy = y - state.lastY;
            if (Math.hypot(dx, dy) >= size * 1.45) break;
            x = minX + Math.random() * (maxX - minX);
            y = minY + Math.random() * (maxY - minY);
          }
        }

        state.lastX = x;
        state.lastY = y;

        const palette = TARGET_PALETTES[Math.floor(Math.random() * TARGET_PALETTES.length)];

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'target';
        btn.setAttribute('aria-label', 'Neon hedef');
        btn.style.width = size + 'px';
        btn.style.height = size + 'px';
        btn.style.left = x + 'px';
        btn.style.top = y + 'px';
        btn.style.setProperty('--target-color', palette.color);
        btn.style.setProperty('--target-glow', palette.glow);

        const ring = document.createElement('span');
        ring.className = 'target-ring';
        const core = document.createElement('span');
        core.className = 'target-core';
        btn.appendChild(ring);
        btn.appendChild(core);

        btn.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (!state.playing || btn !== state.activeTarget) return;

          state.hits += 1;
          state.streak += 1;
          const mult = getMultiplier(state.streak);
          const earned = CONFIG.basePoints * mult;
          state.score += earned;

          sfxHit(state.streak);
          spawnBurst(x, y, palette.color);
          spawnFloatText(x, y - 14, '+' + earned, palette.color);
          updateHud();
          spawnTarget();
        });

        state.activeTarget = btn;
        arena.appendChild(btn);
      }

      // Arena Miss Handler (-1 second penalty)
      arena.addEventListener('pointerdown', function (e) {
        if (!state.playing) return;
        if (e.target && e.target.closest && e.target.closest('.target')) return;

        const rect = arena.getBoundingClientRect();
        const tapX = e.clientX - rect.left;
        const tapY = e.clientY - rect.top;

        state.misses += 1;
        state.streak = 0;
        state.timeLeft = Math.max(0, state.timeLeft - CONFIG.missPenalty);

        sfxMiss();
        triggerPenaltyVisual(tapX, tapY);
        updateHud();

        if (state.timeLeft <= 0) {
          finishGame();
        }
      });

      function tick(now) {
        if (!state.playing) return;
        const delta = (now - state.lastFrameTime) / 1000;
        state.lastFrameTime = now;

        state.timeLeft = Math.max(0, state.timeLeft - delta);
        updateHud();

        if (state.timeLeft <= 0) {
          finishGame();
          return;
        }
        state.rafId = requestAnimationFrame(tick);
      }

      function startGame() {
        ensureAudio();
        if (state.rafId) cancelAnimationFrame(state.rafId);

        state.playing = true;
        state.score = 0;
        state.hits = 0;
        state.misses = 0;
        state.streak = 0;
        state.timeLeft = CONFIG.gameDuration;
        state.lastX = null;
        state.lastY = null;
        state.scoreSaved = false;
        state.lastSavedRecord = null;

        startOverlay.hidden = true;
        endOverlay.hidden = true;

        updateHud();
        spawnTarget();

        state.lastFrameTime = performance.now();
        state.rafId = requestAnimationFrame(tick);
      }

      function finishGame() {
        if (!state.playing) return;
        state.playing = false;
        if (state.rafId) cancelAnimationFrame(state.rafId);
        clearArenaTargets();
        updateHud();
        sfxGameOver();

        const totalTaps = state.hits + state.misses;
        const accuracy = totalTaps > 0 ? Math.round((state.hits / totalTaps) * 100) : 0;

        finalScoreEl.textContent = String(state.score);
        metricHitsEl.textContent = String(state.hits);
        metricMissesEl.textContent = String(state.misses);
        metricAccuracyEl.textContent = accuracy + '%';

        resultBlock.hidden = false;
        saveBtn.disabled = false;
        saveBtn.textContent = 'Kaydet';
        playerNameInput.disabled = false;
        playerNameInput.removeAttribute('aria-invalid');
        formStatus.textContent = '';
        formStatus.className = 'form-status';

        endOverlay.hidden = false;
        loadLeaderboard();
      }

      // Local Fallback Storage (used only if SUPABASE_URL/KEY are still placeholders)
      let memoryScores = [];

      function readLocalScores() {
        try {
          const raw = window.localStorage.getItem(CONFIG.localStorageKey);
          const parsed = raw ? JSON.parse(raw) : null;
          if (Array.isArray(parsed)) {
            memoryScores = parsed;
            return parsed;
          }
        } catch (e) {}
        return memoryScores.slice();
      }

      function writeLocalScore(name, score) {
        const list = readLocalScores();
        list.push({ oyuncu_adi: name, puan: score });
        list.sort(function (a, b) { return b.puan - a.puan; });
        const top10 = list.slice(0, 10);
        memoryScores = top10;
        try {
          window.localStorage.setItem(CONFIG.localStorageKey, JSON.stringify(top10));
        } catch (e) {}
        return top10;
      }

      function renderLeaderboard(rows) {
        boardList.textContent = '';

        if (!rows || rows.length === 0) {
          const emptyLi = document.createElement('li');
          emptyLi.className = 'board-empty';
          emptyLi.textContent = 'Henüz kayıtlı skor yok. İlk skoru sen kaydet!';
          boardList.appendChild(emptyLi);
          return;
        }

        let highlightedOnce = false;
        rows.slice(0, 10).forEach(function (row, idx) {
          const li = document.createElement('li');
          li.className = 'board-item';

          const rowName = String(row.oyuncu_adi || 'İsimsiz');
          const rowScore = Number(row.puan) || 0;

          if (
            !highlightedOnce &&
            state.lastSavedRecord &&
            rowName === state.lastSavedRecord.oyuncu_adi &&
            rowScore === state.lastSavedRecord.puan
          ) {
            li.classList.add('highlight');
            highlightedOnce = true;
          }

          const rank = document.createElement('span');
          rank.className = 'rank-badge' + (idx < 3 ? ' rank-' + (idx + 1) : '');
          rank.textContent = '#' + (idx + 1);

          const nameSpan = document.createElement('span');
          nameSpan.className = 'player-name';
          nameSpan.textContent = rowName;

          const scoreSpan = document.createElement('span');
          scoreSpan.className = 'player-score';
          scoreSpan.textContent = rowScore + ' p';

          li.appendChild(rank);
          li.appendChild(nameSpan);
          li.appendChild(scoreSpan);
          boardList.appendChild(li);
        });
      }

      async function loadLeaderboard() {
        boardList.textContent = '';
        const loadingLi = document.createElement('li');
        loadingLi.className = 'board-empty';
        loadingLi.textContent = 'En iyi 10 skor yükleniyor...';
        boardList.appendChild(loadingLi);

        if (!supabaseClient) {
          modeBadge.textContent = 'Yerel Demo';
          modeBadge.classList.add('demo');
          boardNote.hidden = false;
          boardNote.textContent =
            'Supabase anahtarları henüz girilmedi (App.js içindeki SUPABASE_URL ve SUPABASE_KEY alanlarını doldurun). Skorlar şimdilik bu cihazda yerel olarak gösteriliyor.';
          renderLeaderboard(readLocalScores());
          return;
        }

        modeBadge.textContent = 'Supabase';
        modeBadge.classList.remove('demo');
        boardNote.hidden = true;

        try {
          const res = await supabaseClient
            .from('skorlar')
            .select('oyuncu_adi, puan')
            .order('puan', { ascending: false })
            .limit(10);

          if (res.error) throw res.error;
          renderLeaderboard(res.data || []);
        } catch (err) {
          boardNote.hidden = false;
          boardNote.textContent =
            'Skorlar Supabase üzerinden alınamadı: ' + (err && err.message ? err.message : 'Bağlantı hatası');
          renderLeaderboard([]);
        }
      }

      async function saveScore(playerName) {
        if (state.scoreSaved) return;

        saveBtn.disabled = true;
        saveBtn.textContent = '...';
        formStatus.textContent = 'Skor kaydediliyor...';
        formStatus.className = 'form-status';

        const payload = { oyuncu_adi: playerName, puan: state.score };

        if (!supabaseClient) {
          state.scoreSaved = true;
          state.lastSavedRecord = payload;
          const updated = writeLocalScore(playerName, state.score);
          renderLeaderboard(updated);
          saveBtn.textContent = 'Kaydedildi';
          playerNameInput.disabled = true;
          formStatus.textContent = 'Skor yerel demo listesine kaydedildi!';
          formStatus.className = 'form-status ok';
          return;
        }

        try {
          const res = await supabaseClient
            .from('skorlar')
            .insert([payload]);

          if (res.error) throw res.error;

          state.scoreSaved = true;
          state.lastSavedRecord = payload;
          saveBtn.textContent = 'Kaydedildi';
          playerNameInput.disabled = true;
          formStatus.textContent = 'Skorun Supabase liderlik tablosuna kaydedildi!';
          formStatus.className = 'form-status ok';
          await loadLeaderboard();
        } catch (err) {
          saveBtn.disabled = false;
          saveBtn.textContent = 'Kaydet';
          formStatus.textContent =
            'Kayıt başarısız: ' + (err && err.message ? err.message : 'Supabase bağlantı hatası');
          formStatus.className = 'form-status err';
        }
      }

      // Form Validation & Submit
      playerNameInput.addEventListener('input', function () {
        playerNameInput.removeAttribute('aria-invalid');
        if (formStatus.classList.contains('err')) {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }
      });

      playerNameInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.isComposing) {
          e.preventDefault();
        }
      });

      scoreForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (state.scoreSaved) return;

        const cleanName = playerNameInput.value.trim();
        if (cleanName.length < 2 || cleanName.length > 20) {
          playerNameInput.setAttribute('aria-invalid', 'true');
          formStatus.textContent = 'Lütfen 2 ile 20 karakter arasında bir oyuncu adı girin.';
          formStatus.className = 'form-status err';
          playerNameInput.focus();
          return;
        }

        saveScore(cleanName);
      });

      // Navigation Controls
      startBtn.addEventListener('click', startGame);
      replayBtn.addEventListener('click', startGame);

      openBoardBtn.addEventListener('click', function () {
        startOverlay.hidden = true;
        resultBlock.hidden = true;
        endOverlay.hidden = false;
        loadLeaderboard();
      });

      backMenuBtn.addEventListener('click', function () {
        endOverlay.hidden = true;
        startOverlay.hidden = false;
      });
    })();
  </script>
</body>
</html>`;

export default function App() {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe
          title="Neon Refleks"
          srcDoc={GAME_HTML}
          style={{ width: '100%', height: '100%', border: 'none', backgroundColor: '#05070e' }}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#05070e" />
      <WebView
        source={{ html: GAME_HTML }}
        style={styles.webview}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        mixedContentMode="compatibility"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05070e',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  webview: {
    flex: 1,
    backgroundColor: '#05070e',
  },
});
