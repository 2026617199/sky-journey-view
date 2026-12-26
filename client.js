window.__ModuleLoader__.load({
  id: '@local/sky-journey-view',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'skyJourney';

    const zh = {
      'view.tab': '光遇',
      'eyebrow': '光遇 · 星野手记',
      'hero.untitled': '未命名的旅程',
      'hero.subtitle': '把每一次对话，走成一段追光的路。',
      'hero.running': '正在穿越云海',
      'hero.idle': '云海静谧，光仍在',
      'hero.turns': '已走过 {count} 段旅程',
      'hero.turnsPending': '等待点亮第一颗星',
      'mood.group': '选择天色',
      'mood.dusk': '暮色',
      'mood.night': '极夜',
      'mood.dawn': '晨光',
      'stats.label': '旅程的光迹',
      'stats.wings': '光之翼',
      'stats.wingsHint': '完成的回合',
      'stats.fire': '心火',
      'stats.fireHint': '累计 Token',
      'stats.time': '云时',
      'stats.timeHint': '思考与行动',
      'orbit.kicker': '星轨',
      'orbit.title': '回望走过的路',
      'orbit.desc': '每一段对话，都是星海中的一站。轻触一颗星，回看这一回合的摘录。',
      'orbit.nav': '选择一段旅程',
      'orbit.selected': '第 {n} 段旅程',
      'orbit.prompt': '你的话',
      'orbit.response': '光的回响',
      'orbit.noPrompt': '尚无文字',
      'orbit.starLabel': '第 {n} 段旅程：{prompt}',
      'orbit.emptyPrompt': '这一段还没有留下文字。',
      'orbit.emptyResponse': '这一回合仍在回响。',
      'orbit.emptyTitle': '星轨尚未点亮',
      'orbit.emptyBody': '回到对话写下第一句话，它会成为这里的第一颗星。',
      'orbit.earlier': '更早的 {count} 段旅程，已化作远星。',
      'orbit.previewHint': '星轨展示提示词与回复的预览，完整内容请回到「对话」查看。',
      'notes.kicker': '星光手记',
      'notes.title': '这一程要做的事',
      'notes.progress': '已完成 {done} / {total}',
      'notes.emptyTitle': '这一页还空着',
      'notes.emptyBody': '写下第一件想做的事，它会在这里化作一颗星。',
      'notes.emptyHint': '可以在对话中请助手维护待办；新手记随下一回合开始。',
      'notes.scope': '手记只跟随当前回合；下一回合开始时会自动翻开新的一页。',
      'notes.status.completed': '已点亮',
      'notes.status.in_progress': '正在点亮',
      'notes.status.pending': '等待点亮',
      'unit.seconds': '{n} 秒',
      'unit.minutes': '{n} 分',
      'unit.hours': '{n} 小时',
      'unit.days': '{n} 天',
      'footer': '这里只读取本会话的日志与投影，不会改动你的对话。',
    };

    const en = {
      'view.tab': 'Sky',
      'eyebrow': 'Sky · Starfield journal',
      'hero.untitled': 'An untitled journey',
      'hero.subtitle': 'Every conversation becomes a walk toward the light.',
      'hero.running': 'Crossing the cloud sea',
      'hero.idle': 'Still clouds, steady light',
      'hero.turns': 'Turns traveled: {count}',
      'hero.turnsPending': 'Waiting for the first star',
      'mood.group': 'Choose a sky mood',
      'mood.dusk': 'Dusk',
      'mood.night': 'Deep night',
      'mood.dawn': 'Dawn',
      'stats.label': 'Lights along the journey',
      'stats.wings': 'Wings of light',
      'stats.wingsHint': 'Completed turns',
      'stats.fire': 'Inner flame',
      'stats.fireHint': 'Tokens used',
      'stats.time': 'Cloud time',
      'stats.timeHint': 'Thinking and action',
      'orbit.kicker': 'Star trail',
      'orbit.title': 'Look back at the road',
      'orbit.desc': 'Each turn is a stop in the star sea. Pick a star to revisit a preview of that turn.',
      'orbit.nav': 'Choose a turn',
      'orbit.selected': 'Turn {n}',
      'orbit.prompt': 'You said',
      'orbit.response': 'The reply',
      'orbit.noPrompt': 'No words yet',
      'orbit.starLabel': 'Turn {n}: {prompt}',
      'orbit.emptyPrompt': 'No words were left for this turn.',
      'orbit.emptyResponse': 'This turn is still echoing.',
      'orbit.emptyTitle': 'No stars on the trail yet',
      'orbit.emptyBody': 'Return to Chat and write your first message. It will become the first star here.',
      'orbit.earlier': '{count} earlier turns are distant stars.',
      'orbit.previewHint': 'The star trail shows prompt and reply previews. Open Chat for the full turn.',
      'notes.kicker': 'Starlight notes',
      'notes.title': 'This turn’s plan',
      'notes.progress': 'Completed {done} / {total}',
      'notes.emptyTitle': 'This page is still blank',
      'notes.emptyBody': 'Write down the first thing you want to do. It will become a star here.',
      'notes.emptyHint': 'Ask the assistant in Chat to keep a to-do list. A new turn begins a fresh page.',
      'notes.scope': 'The notes follow the current turn; the next turn begins a fresh page.',
      'notes.status.completed': 'Lit',
      'notes.status.in_progress': 'Lighting up',
      'notes.status.pending': 'Waiting to be lit',
      'unit.seconds': '{n}s',
      'unit.minutes': '{n} min',
      'unit.hours': '{n} h',
      'unit.days': '{n} d',
      'footer': 'Reads only this session’s log and projections. Your conversation is never changed here.',
    };

    const CSS = `
.skyj-root {
  isolation: isolate;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  padding-bottom: calc(var(--dsh-composer-height, 152px) + 8px);
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  container-type: inline-size;
  container-name: skyj;
}
.skyj-root *, .skyj-root *::before, .skyj-root *::after { box-sizing: border-box; }
.skyj-scroll {
  box-sizing: border-box;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: none;
  padding: 20px clamp(14px, 2.5vw, 30px) 10px;
  scrollbar-gutter: stable;
}
.skyj-scroll:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -2px; }
.skyj-shell {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}

/* Hero artwork uses its own palette; all surrounding UI uses host theme tokens. */
.skyj-hero {
  position: relative;
  isolation: isolate;
  display: flex;
  min-height: clamp(336px, 35vw, 400px);
  overflow: hidden;
  border-radius: 26px;
  color: #fff8e8;
  background: linear-gradient(180deg, var(--skyj-top) 0%, var(--skyj-mid) 47%, var(--skyj-low) 78%, var(--skyj-horizon) 100%);
  box-shadow: 0 18px 46px -28px color-mix(in srgb, var(--dsw-alias-label-primary) 52%, transparent);
}
.skyj-hero[data-mood="dusk"] {
  --skyj-top: #0a2b43;
  --skyj-mid: #1d607c;
  --skyj-low: #c98777;
  --skyj-horizon: #ffd19a;
  --skyj-sun: #ffe1a1;
  --skyj-sun-core: #fff8dc;
  --skyj-sun-glow: rgba(255, 205, 129, 0.5);
  --skyj-cloud-a: #bfe4e2;
  --skyj-cloud-b: #f9ccb3;
  --skyj-island: #19465b;
  --skyj-hill-far: #123c50;
  --skyj-hill-near: #082533;
  --skyj-figure: #061b27;
  --skyj-figure-edge: #67b0b3;
  --skyj-star: #fff2c5;
  --skyj-bird: #f8ead1;
  --skyj-mote: #ffdf9a;
}
.skyj-hero[data-mood="night"] {
  --skyj-top: #050a1b;
  --skyj-mid: #111c3f;
  --skyj-low: #39325f;
  --skyj-horizon: #8e78bb;
  --skyj-sun: #eff3ff;
  --skyj-sun-core: #ffffff;
  --skyj-sun-glow: rgba(153, 181, 255, 0.36);
  --skyj-cloud-a: #7f9dde;
  --skyj-cloud-b: #b6a8e1;
  --skyj-island: #20264f;
  --skyj-hill-far: #172247;
  --skyj-hill-near: #070d21;
  --skyj-figure: #030817;
  --skyj-figure-edge: #8da5de;
  --skyj-star: #fff4d8;
  --skyj-bird: #eef1ff;
  --skyj-mote: #d9dcff;
}
.skyj-hero[data-mood="dawn"] {
  --skyj-top: #425e87;
  --skyj-mid: #b27b8a;
  --skyj-low: #f0a67c;
  --skyj-horizon: #ffe3a9;
  --skyj-sun: #fff0bd;
  --skyj-sun-core: #fffbe7;
  --skyj-sun-glow: rgba(255, 223, 165, 0.5);
  --skyj-cloud-a: #ffe2cb;
  --skyj-cloud-b: #fff4d7;
  --skyj-island: #8b5763;
  --skyj-hill-far: #805261;
  --skyj-hill-near: #3d2c3f;
  --skyj-figure: #2a1b2e;
  --skyj-figure-edge: #dca58d;
  --skyj-star: #fff8e3;
  --skyj-bird: #fff4dc;
  --skyj-mote: #ffe8a8;
}
.skyj-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    linear-gradient(98deg, rgba(4, 18, 27, 0.84) 0%, rgba(4, 18, 27, 0.68) 36%, rgba(4, 18, 27, 0.4) 58%, rgba(4, 18, 27, 0.12) 78%, rgba(4, 18, 27, 0) 93%),
    linear-gradient(0deg, rgba(3, 15, 23, 0.44) 0%, rgba(3, 15, 23, 0) 36%);
}
.skyj-hero-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex: 1;
  flex-direction: column;
  width: 100%;
  min-height: clamp(336px, 35vw, 400px);
  padding: 24px clamp(20px, 3vw, 32px) 22px;
}
.skyj-hero-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
}
.skyj-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: rgba(255, 247, 225, 0.9);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.5;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
  text-transform: uppercase;
}
.skyj-eyebrow svg { flex: none; }
.skyj-moods {
  display: inline-flex;
  gap: 3px;
  padding: 3px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(4, 18, 27, 0.34);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
.skyj-mood {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 28px;
  appearance: none;
  padding: 7px 10px;
  border: 0;
  border-radius: 999px;
  color: rgba(255, 248, 232, 0.82);
  background: transparent;
  font: inherit;
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background 180ms ease, color 180ms ease;
}
.skyj-mood:hover { color: #fff8e8; background: rgba(255, 255, 255, 0.12); }
.skyj-mood.is-active { color: #173342; background: rgba(255, 247, 226, 0.95); }
.skyj-mood:focus-visible { outline: 2px solid rgba(255, 255, 255, 0.94); outline-offset: 2px; }
.skyj-mood-dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; opacity: 0.8; }
.skyj-hero-copy { max-width: min(700px, 68%); margin-top: 42px; }
.skyj-hero-title {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin: 0;
  color: #fff8e8;
  font-family: "Noto Serif SC", "Songti SC", "STSong", "Source Han Serif SC", Georgia, serif;
  font-size: clamp(29px, 3.4cqw + 12px, 40px);
  font-weight: 600;
  line-height: 1.22;
  letter-spacing: 0.015em;
  overflow-wrap: anywhere;
  text-shadow: 0 2px 18px rgba(2, 14, 22, 0.45);
  text-wrap: balance;
}
.skyj-hero-subtitle {
  margin: 10px 0 0;
  color: rgba(255, 248, 232, 0.84);
  font-size: clamp(13px, 1.2cqw + 6px, 15px);
  line-height: 1.75;
  letter-spacing: 0.025em;
  text-shadow: 0 1px 12px rgba(2, 14, 22, 0.42);
}
.skyj-hero-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-top: auto;
  padding-top: 28px;
}
.skyj-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  color: #fff8e8;
  background: rgba(6, 20, 26, 0.4);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  font-size: 12px;
  line-height: 1.2;
}
.skyj-status-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: #a9e5d4;
  box-shadow: 0 0 0 4px rgba(169, 229, 212, 0.12);
}
.skyj-status-dot.is-running {
  background: #ffe19a;
  box-shadow: 0 0 0 4px rgba(255, 225, 154, 0.14);
  animation: skyj-status-pulse 1.9s ease-out infinite;
}
.skyj-hero-turns { color: rgba(255, 248, 232, 0.76); font-size: 12px; letter-spacing: 0.04em; }

.skyj-art { position: absolute; inset: 0; pointer-events: none; }
.skyj-sun {
  position: absolute;
  top: 14%;
  right: 12%;
  width: clamp(172px, 23vw, 250px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, var(--skyj-sun-core) 0 13%, var(--skyj-sun) 24%, var(--skyj-sun-glow) 46%, transparent 71%);
  animation: skyj-breathe 9s ease-in-out infinite alternate;
}
.skyj-star-pin {
  position: absolute;
  border-radius: 50%;
  background: var(--skyj-star);
  box-shadow: 0 0 6px 1px color-mix(in srgb, var(--skyj-star) 55%, transparent);
  animation: skyj-twinkle 4.2s ease-in-out infinite alternate;
}
.skyj-star-pin.is-spark {
  border-radius: 0;
  box-shadow: none;
  clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%);
}
.skyj-clouds { position: absolute; inset: 0; width: 100%; height: 100%; }
.skyj-cloud-far { fill: var(--skyj-cloud-a); opacity: 0.24; }
.skyj-cloud-mid { fill: var(--skyj-cloud-b); opacity: 0.28; }
.skyj-island { fill: var(--skyj-island); opacity: 0.72; }
.skyj-island-small { fill: var(--skyj-island); opacity: 0.46; }
.skyj-hill-far { fill: var(--skyj-hill-far); opacity: 0.82; }
.skyj-hill-near { fill: var(--skyj-hill-near); }
.skyj-bird { position: absolute; display: block; animation: skyj-glide 12s ease-in-out infinite alternate; opacity: 0.82; }
.skyj-bird path { fill: none; stroke: var(--skyj-bird); stroke-width: 1.7; stroke-linecap: round; }
.skyj-mote {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, var(--skyj-mote) 0 24%, color-mix(in srgb, var(--skyj-mote) 45%, transparent) 46%, transparent 70%);
  animation: skyj-mote-float 11s linear infinite;
}
.skyj-traveler { position: absolute; right: 15%; bottom: 7%; width: clamp(64px, 7vw, 88px); height: auto; overflow: visible; }
.skyj-figure-fill { fill: var(--skyj-figure); }
.skyj-figure-stroke { fill: none; stroke: var(--skyj-figure); stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.skyj-figure-rim { fill: none; stroke: var(--skyj-figure-edge); stroke-width: 1.7; stroke-linecap: round; opacity: 0.64; }
.skyj-cape-star { fill: var(--skyj-sun-core); }
.skyj-hand-light { fill: var(--skyj-sun-core); filter: drop-shadow(0 0 7px var(--skyj-sun)); animation: skyj-hand-breathe 3.8s ease-in-out infinite alternate; }

.skyj-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.skyj-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding: 16px 18px 15px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 18px;
  background: var(--dsw-alias-bg-layer-1);
}
.skyj-stat-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
.skyj-stat-icon {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 9px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.skyj-stat-label { color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 500; line-height: 1.4; letter-spacing: 0.02em; }
.skyj-stat-value {
  margin-top: 5px;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(23px, 2.8cqw, 30px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.skyj-stat-hint { color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.5; }

.skyj-lower { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(260px, 1fr); gap: 14px; align-items: stretch; }
.skyj-card {
  display: flex;
  flex-direction: column;
  gap: 13px;
  min-width: 0;
  padding: 20px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 20px;
  background: var(--dsw-alias-bg-layer-1);
}
.skyj-card-head { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.skyj-kicker { margin: 0; color: var(--dsw-alias-brand-primary); font-size: 11.5px; font-weight: 600; line-height: 1.4; letter-spacing: 0.1em; text-transform: uppercase; }
.skyj-card-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 20px; font-weight: 600; line-height: 1.35; letter-spacing: -0.01em; }
.skyj-card-desc { margin: -4px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.65; }

.skyj-orbit-body { display: flex; flex: 1; align-items: stretch; gap: 14px; min-width: 0; }
.skyj-map {
  position: relative;
  flex: 1 1 260px;
  min-width: 0;
  min-height: 218px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  background:
    radial-gradient(130% 105% at 50% 108%, color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent), transparent 58%),
    radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--dsw-alias-label-secondary) 16%, transparent) 1.1px, transparent 1.5px) 0 0 / 18px 18px,
    var(--dsw-alias-bg-layer-2);
}
.skyj-map-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.skyj-map-line { fill: none; stroke: color-mix(in srgb, var(--dsw-alias-brand-primary) 40%, var(--dsw-alias-border-l1)); stroke-width: 1.4; opacity: 0.86; }
.skyj-map-line.is-soft { stroke: var(--dsw-alias-border-l1); stroke-width: 5; opacity: 0.36; }
.skyj-star-node {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  cursor: pointer;
  transform: translate(-50%, -50%);
  transition: transform 180ms ease, background 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}
.skyj-star-node:hover { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-brand-primary); transform: translate(-50%, -50%) scale(1.06); }
.skyj-star-node.is-active {
  color: var(--dsw-alias-brand-primary);
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent), 0 0 22px color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent);
  transform: translate(-50%, -50%) scale(1.08);
}
.skyj-star-node:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 3px; }
.skyj-turn {
  display: flex;
  flex: 0 0 41%;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  max-width: 320px;
  padding: 15px 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-2);
}
.skyj-turn-head { display: flex; align-items: center; gap: 7px; }
.skyj-turn-index { color: var(--dsw-alias-brand-primary); font-size: 12px; font-weight: 600; line-height: 1.4; letter-spacing: 0.03em; }
.skyj-turn-block { display: flex; flex-direction: column; gap: 3px; min-width: 0; padding-left: 10px; border-left: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, transparent); }
.skyj-turn-block.is-response { border-left-color: color-mix(in srgb, var(--dsw-alias-label-secondary) 28%, transparent); }
.skyj-turn-label { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11px; font-weight: 600; line-height: 1.45; letter-spacing: 0.06em; }
.skyj-turn-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.skyj-turn-block.is-response .skyj-turn-text { -webkit-line-clamp: 5; }
.skyj-turn-text.is-empty { color: var(--dsw-alias-label-secondary); font-style: italic; }
.skyj-orbit-foot { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; }

.skyj-notes-progress { display: flex; flex-direction: column; gap: 7px; }
.skyj-progress-meta { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 1.45; }
.skyj-progress-pct { color: var(--dsw-alias-brand-primary); font-weight: 600; font-variant-numeric: tabular-nums; }
.skyj-progress-track { height: 6px; overflow: hidden; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-secondary) 14%, transparent); }
.skyj-progress-fill { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-brand-primary) 74%, var(--dsw-alias-bg-layer-1)), var(--dsw-alias-brand-primary)); transition: width 360ms ease; }
.skyj-note-list { display: flex; flex-direction: column; gap: 10px; margin: 0; padding: 0; list-style: none; }
.skyj-note { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
.skyj-note-mark {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  border: 1.5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  color: var(--dsw-alias-bg-layer-1);
  background: transparent;
}
.skyj-note.is-current .skyj-note-mark { position: relative; border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent); }
.skyj-note.is-current .skyj-note-mark::after { content: ""; position: absolute; inset: 4px; border-radius: 50%; background: var(--dsw-alias-brand-primary); animation: skyj-note-pulse 2.1s ease-in-out infinite alternate; }
.skyj-note.is-done .skyj-note-mark { border-color: var(--dsw-alias-brand-primary); background: var(--dsw-alias-brand-primary); }
.skyj-note-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.skyj-note-content { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.skyj-note-tag { color: var(--dsw-alias-brand-primary); font-size: 11px; font-weight: 500; line-height: 1.45; }
.skyj-note.is-current .skyj-note-text { font-weight: 600; }
.skyj-note.is-done .skyj-note-text { color: var(--dsw-alias-label-secondary); text-decoration: line-through; text-decoration-color: color-mix(in srgb, var(--dsw-alias-label-secondary) 55%, transparent); }
.skyj-more { margin: -2px 0 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; }

.skyj-empty {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 184px;
  padding: 22px 18px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 56%, transparent);
  text-align: center;
}
.skyj-empty-mark { display: grid; place-items: center; width: 42px; height: 42px; margin-bottom: 2px; border-radius: 50%; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }
.skyj-empty-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 14px; font-weight: 600; line-height: 1.5; }
.skyj-empty-body { max-width: 355px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12.5px; line-height: 1.65; }
.skyj-empty-hint { max-width: 355px; margin: 1px 0 0; color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.55; opacity: 0.86; }

.skyj-foot { margin: 0 4px; color: var(--dsw-alias-label-secondary); font-size: 11px; line-height: 1.6; text-align: center; }
.skyj-sr { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

@keyframes skyj-breathe { from { transform: scale(0.97); opacity: 0.9; } to { transform: scale(1.035); opacity: 1; } }
@keyframes skyj-twinkle { from { opacity: 0.28; transform: scale(0.82); } to { opacity: 0.95; transform: scale(1.08); } }
@keyframes skyj-glide { from { transform: translate3d(-8px, 4px, 0) rotate(-3deg); } to { transform: translate3d(11px, -7px, 0) rotate(2deg); } }
@keyframes skyj-mote-float {
  0% { transform: translate3d(0, 14px, 0) scale(0.62); opacity: 0; }
  18% { opacity: 0.82; }
  100% { transform: translate3d(var(--skyj-drift, 10px), -230px, 0) scale(1.06); opacity: 0; }
}
@keyframes skyj-hand-breathe { from { opacity: 0.7; } to { opacity: 1; } }
@keyframes skyj-status-pulse {
  0% { box-shadow: 0 0 0 0 rgba(255, 225, 154, 0.36); }
  75%, 100% { box-shadow: 0 0 0 6px rgba(255, 225, 154, 0); }
}
@keyframes skyj-note-pulse { from { opacity: 0.45; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }

@container skyj (max-width: 880px) {
  .skyj-lower { grid-template-columns: minmax(0, 1fr); }
}
@container skyj (max-width: 760px) {
  .skyj-orbit-body { flex-direction: column; }
  .skyj-turn { flex: 0 0 auto; width: 100%; max-width: none; }
  .skyj-map { flex: 0 0 auto; min-height: 204px; }
}
@container skyj (max-width: 600px) {
  .skyj-stats { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  .skyj-stat { padding: 14px 16px; }
}
@container skyj (max-width: 520px) {
  .skyj-shell { gap: 13px; }
  .skyj-hero { min-height: 336px; border-radius: 22px; }
  .skyj-hero-content { min-height: 336px; padding: 18px 18px 18px; }
  .skyj-eyebrow { gap: 6px; font-size: 11px; letter-spacing: 0.12em; }
  .skyj-mood { gap: 4px; padding: 6px 8px; font-size: 11px; }
  .skyj-hero-copy { max-width: 86%; margin-top: 30px; }
  .skyj-hero-title { font-size: 26px; -webkit-line-clamp: 4; }
  .skyj-hero-subtitle { font-size: 13px; }
  .skyj-hero-status { gap: 8px 10px; padding-top: 24px; }
  .skyj-sun { top: 18%; right: -34px; width: 138px; }
  .skyj-traveler { right: 10%; bottom: 6%; width: 64px; }
  .skyj-card { gap: 12px; padding: 16px; border-radius: 18px; }
  .skyj-card-title { font-size: 18px; }
  .skyj-map { min-height: 186px; }
  .skyj-star-node { height: 30px; min-width: 30px; padding: 0 7px; font-size: 10.5px; }
  .skyj-foot { margin: 0 2px; font-size: 10.5px; text-align: left; }
}
@media (max-width: 640px) {
  .skyj-scroll { padding: 14px 12px 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .skyj-root *, .skyj-root *::before, .skyj-root *::after { animation: none !important; transition: none !important; }
}
`;

    const STAR_PINS = [
      [5, 16, 2.4, 1.2, false], [14, 33, 2.8, 3.4, true], [23, 10, 2.2, 2.2, false],
      [30, 24, 2.6, 4.6, false], [38, 8, 2.4, 0.8, true], [44, 31, 2.1, 3.8, false],
      [51, 14, 2.8, 5.2, false], [57, 38, 2.1, 1.7, true], [63, 20, 2.4, 2.7, false],
      [68, 7, 2, 4.0, false], [71, 30, 2.6, 0.4, true], [79, 15, 2.8, 3.1, false],
      [84, 37, 2.2, 5.6, false], [88, 9, 2.1, 1.5, false], [92, 24, 3, 2.9, true],
      [97, 13, 2.2, 4.2, false], [97, 43, 2.4, 0.7, false], [34, 43, 2, 4.8, true],
      [18, 51, 2.3, 2.0, false], [46, 43, 2, 3.5, false], [60, 47, 2.3, 1.0, false],
      [77, 45, 2, 5.0, true], [88, 55, 2.2, 2.4, false],
    ];

    const MOTES = [
      { x: 8, y: 69, size: 5, delay: 0, duration: 11, drift: 14 },
      { x: 19, y: 78, size: 3, delay: 4, duration: 13, drift: -8 },
      { x: 31, y: 67, size: 4, delay: 2, duration: 10, drift: 10 },
      { x: 46, y: 82, size: 3, delay: 6, duration: 12, drift: -12 },
      { x: 58, y: 70, size: 5, delay: 1, duration: 14, drift: 10 },
      { x: 72, y: 80, size: 3, delay: 7, duration: 11, drift: -9 },
      { x: 82, y: 64, size: 4, delay: 3, duration: 13, drift: 14 },
      { x: 93, y: 78, size: 3, delay: 5, duration: 10, drift: -11 },
      { x: 52, y: 46, size: 3, delay: 8, duration: 15, drift: 6 },
    ];

    const BIRDS = [
      { left: '63%', top: '20%', width: 30, delay: 0 },
      { left: '72%', top: '14%', width: 23, delay: 1.8 },
      { left: '81%', top: '23%', width: 20, delay: 0.7 },
    ];

    const MOODS = ['dusk', 'night', 'dawn'];

    const ORBIT_POINTS = {
      1: [[48, 50]],
      2: [[24, 62], [76, 36]],
      3: [[15, 64], [50, 30], [85, 58]],
      4: [[12, 64], [36, 34], [64, 60], [88, 30]],
      5: [[9, 68], [29, 38], [50, 60], [71, 30], [91, 54]],
      6: [[8, 68], [24, 38], [40, 58], [57, 28], [74, 54], [92, 32]],
    };

    function StarGlyph(props) {
      const size = props && props.size ? props.size : 16;
      return h('svg', {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'currentColor', 'aria-hidden': true,
      }, h('path', { d: 'M12 2.8 14.6 9.4 21.2 12l-6.6 2.6L12 21.2l-2.6-6.6L2.8 12l6.6-2.6Z' }));
    }

    function CheckGlyph(props) {
      const size = props && props.size ? props.size : 11;
      return h('svg', { viewBox: '0 0 12 12', width: size, height: size, 'aria-hidden': true },
        h('path', { d: 'M2.4 6.2 5 8.7 9.7 3.5', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function Glyph(props) {
      const size = props.size || 18;
      const common = {
        viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      };
      if (props.name === 'wings') {
        return h('svg', common,
          h('path', { d: 'M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z' }),
          h('path', { d: 'M16 8 2 22' }),
          h('path', { d: 'M17.5 15H9' }));
      }
      if (props.name === 'flame') {
        return h('svg', common,
          h('path', { d: 'M12 3.2c.8 3.3 4.6 5.1 4.6 9.8a4.6 4.6 0 0 1-9.2 0c0-1.9.8-3.4 2.2-4.9.1 1.4.7 2.3 1.5 2.8.1-2.7.4-5.4.9-7.7Z' }),
          h('path', { d: 'M12 14.1c-1.1.8-1.7 1.7-1.7 2.7a1.7 1.7 0 0 0 3.4 0c0-1-.6-1.9-1.7-2.7Z' }));
      }
      return h('svg', common,
        h('circle', { cx: 12, cy: 12, r: 8.2 }),
        h('path', { d: 'M12 7.2V12l3.2 2' }));
    }

    function EmptyState(props) {
      return h('div', { className: 'skyj-empty' },
        h('span', { className: 'skyj-empty-mark', 'aria-hidden': true }, h(StarGlyph, { size: 22 })),
        h('p', { className: 'skyj-empty-title' }, props.t(props.titleKey)),
        h('p', { className: 'skyj-empty-body' }, props.t(props.bodyKey)),
        props.hintKey ? h('p', { className: 'skyj-empty-hint' }, props.t(props.hintKey)) : null);
    }

    function StatCard(props) {
      return h('div', { className: 'skyj-stat' },
        h('div', { className: 'skyj-stat-top' },
          h('span', { className: 'skyj-stat-icon', 'aria-hidden': true }, h(Glyph, { name: props.icon, size: 17 })),
          h('span', { className: 'skyj-stat-label' }, props.label)),
        h('span', { className: 'skyj-stat-value', title: props.title || undefined }, props.value),
        h('span', { className: 'skyj-stat-hint' }, props.hint));
    }

    function Constellation(props) {
      const points = ORBIT_POINTS[props.turns.length];
      const line = points.map((p, i) => (i === 0 ? 'M ' : 'L ') + p[0] + ' ' + p[1]).join(' ');
      return h('div', { className: 'skyj-map', role: 'group', 'aria-label': props.t('orbit.nav') },
        h('svg', { className: 'skyj-map-lines', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': true },
          h('path', { className: 'skyj-map-line is-soft', d: line, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' }),
          h('path', { className: 'skyj-map-line', d: line, vectorEffect: 'non-scaling-stroke', strokeLinecap: 'round', strokeLinejoin: 'round' })),
        props.turns.map((entry, index) => {
          const point = points[index];
          const prompt = String(entry.prompt || '').replace(/\s+/g, ' ').trim();
          const label = props.t('orbit.starLabel', { n: entry.turn, prompt: prompt || props.t('orbit.noPrompt') });
          const active = props.activeEntry !== null && props.activeEntry.turn === entry.turn;
          return h('button', {
            key: entry.turn,
            type: 'button',
            className: 'skyj-star-node' + (active ? ' is-active' : ''),
            style: { left: point[0] + '%', top: point[1] + '%' },
            'aria-pressed': active,
            'aria-label': label,
            title: label,
            onClick: () => props.onPick(entry.turn),
          }, h('span', { 'aria-hidden': true }, String(entry.turn)));
        }));
    }

    function TurnDetail(props) {
      const entry = props.entry;
      const prompt = String(entry.prompt || '').trim();
      const response = String(entry.response || '').trim();
      return h('article', { className: 'skyj-turn', 'aria-live': 'polite' },
        h('div', { className: 'skyj-turn-head' },
          h(StarGlyph, { size: 12 }),
          h('span', { className: 'skyj-turn-index' }, props.t('orbit.selected', { n: entry.turn }))),
        h('div', { className: 'skyj-turn-block' },
          h('p', { className: 'skyj-turn-label' }, props.t('orbit.prompt')),
          h('p', { className: 'skyj-turn-text' + (prompt ? '' : ' is-empty') }, prompt || props.t('orbit.emptyPrompt'))),
        h('div', { className: 'skyj-turn-block is-response' },
          h('p', { className: 'skyj-turn-label' }, props.t('orbit.response')),
          h('p', { className: 'skyj-turn-text' + (response ? '' : ' is-empty') }, response || props.t('orbit.emptyResponse'))));
    }

    function NotesCard(props) {
      const t = props.t;
      const items = props.items;
      const total = items.length;
      const percent = props.percent;
      return h('section', { className: 'skyj-card skyj-notes', 'aria-label': t('notes.kicker') },
        h('header', { className: 'skyj-card-head' },
          h('p', { className: 'skyj-kicker' }, t('notes.kicker')),
          h('h3', { className: 'skyj-card-title' }, t('notes.title'))),
        total > 0 ? h(React.Fragment, null,
          h('div', { className: 'skyj-notes-progress' },
            h('div', { className: 'skyj-progress-meta' },
              h('span', null, t('notes.progress', { done: props.done, total })),
              h('span', { className: 'skyj-progress-pct' }, percent + '%')),
            h('div', {
              className: 'skyj-progress-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100,
              'aria-valuenow': percent, 'aria-label': t('notes.progress', { done: props.done, total }),
            }, h('span', { className: 'skyj-progress-fill', style: { width: percent + '%' } }))),
          h('ul', { className: 'skyj-note-list' }, items.map((item, index) => {
            const status = item && (item.status === 'completed' || item.status === 'in_progress') ? item.status : 'pending';
            const content = String(item && item.content !== undefined ? item.content : '');
            const statusText = t('notes.status.' + status);
            return h('li', {
              key: index, className: 'skyj-note' + (status === 'completed' ? ' is-done' : status === 'in_progress' ? ' is-current' : ''),
            },
              h('span', { className: 'skyj-note-mark', 'aria-hidden': true }, status === 'completed' ? h(CheckGlyph, { size: 11 }) : null),
              h('span', { className: 'skyj-note-content' },
                h('span', { className: 'skyj-note-text' }, content),
                status === 'in_progress' ? h('span', { className: 'skyj-note-tag', 'aria-hidden': true }, statusText) : null,
                h('span', { className: 'skyj-sr' }, ' — ' + statusText)));
          })))
        : h(EmptyState, { t, titleKey: 'notes.emptyTitle', bodyKey: 'notes.emptyBody', hintKey: 'notes.emptyHint' }),
        h('p', { className: 'skyj-more' }, t('notes.scope')));
    }

    function finite(value) {
      return typeof value === 'number' && Number.isFinite(value) ? value : 0;
    }

    function groupNumber(value) {
      return String(Math.max(0, Math.round(finite(value)))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function compactNumber(value) {
      const n = Math.max(0, finite(value));
      if (n < 1000000) return groupNumber(n);
      if (n < 1000000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
      return (n / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    }

    function formatDuration(t, ms) {
      const value = Math.max(0, finite(ms));
      if (value < 60000) return t('unit.seconds', { n: Math.round(value / 1000) });
      const minute = value / 60000;
      if (minute < 60) return t('unit.minutes', { n: minute < 10 ? minute.toFixed(1).replace(/\.0$/, '') : String(Math.round(minute)) });
      const hour = minute / 60;
      if (hour < 24) return t('unit.hours', { n: hour < 10 ? hour.toFixed(1).replace(/\.0$/, '') : String(Math.round(hour)) });
      const day = hour / 24;
      return t('unit.days', { n: day < 10 ? day.toFixed(1).replace(/\.0$/, '') : String(Math.round(day)) });
    }

    function Backdrop() {
      const starPins = STAR_PINS.map((star, index) => {
        const x = star[0], y = star[1], size = star[2], delay = star[3], spark = star[4];
        const edge = spark ? 9 + size * 1.8 : size;
        return h('span', {
          key: 'star-' + index,
          className: 'skyj-star-pin' + (spark ? ' is-spark' : ''),
          style: {
            left: x + '%', top: y + '%', width: edge + 'px', height: edge + 'px',
            animationDelay: delay + 's', animationDuration: (3.8 + (index % 4) * 0.65) + 's',
          },
        });
      });

      const motes = MOTES.map((mote, index) => h('span', {
        key: 'mote-' + index,
        className: 'skyj-mote',
        style: {
          left: mote.x + '%', top: mote.y + '%', width: (mote.size * 3.4) + 'px', height: (mote.size * 3.4) + 'px',
          animationDelay: mote.delay + 's', animationDuration: mote.duration + 's', '--skyj-drift': mote.drift + 'px',
        },
      }));

      const birds = BIRDS.map((bird, index) => h('svg', {
        key: 'bird-' + index, className: 'skyj-bird', viewBox: '0 0 40 16',
        style: { left: bird.left, top: bird.top, width: bird.width + 'px', animationDelay: bird.delay + 's' },
      }, h('path', { d: 'M1 9 Q10 -2 20 8 Q30 -2 39 9' })));

      return h('div', { className: 'skyj-art', 'aria-hidden': true },
        h('div', { className: 'skyj-sun' }),
        starPins,
        h('svg', { className: 'skyj-clouds', viewBox: '0 0 1200 420', preserveAspectRatio: 'none' },
          h('path', {
            className: 'skyj-cloud-far',
            d: 'M-20 252 C50 242 80 205 140 213 C175 174 238 169 280 202 C310 178 360 182 390 206 C431 176 490 179 520 213 C560 185 620 195 656 223 C697 168 782 152 839 193 C875 169 929 174 958 206 C1005 182 1045 188 1077 213 C1110 189 1155 193 1220 230 L1220 420 L-20 420 Z',
          }),
          h('path', {
            className: 'skyj-cloud-mid',
            d: 'M-20 306 C55 286 110 303 156 280 C200 253 250 262 276 292 C320 277 365 285 398 306 C452 257 534 259 568 299 C622 267 684 277 722 303 C765 255 839 241 892 275 C938 242 1002 244 1046 274 C1082 254 1134 262 1220 286 L1220 420 L-20 420 Z',
          }),
          h('path', {
            className: 'skyj-island-small',
            d: 'M292 302 C308 289 342 289 366 297 L354 308 L347 322 L337 308 L318 304 Z',
          }),
          h('path', {
            className: 'skyj-island',
            d: 'M866 288 C900 270 960 271 994 284 C1010 288 1025 289 1040 294 L1018 307 L1007 333 L995 311 L975 304 L961 330 L947 304 L922 299 L895 292 Z',
          }),
          h('path', {
            className: 'skyj-hill-far',
            d: 'M-30 346 C48 320 108 314 166 331 C213 344 256 364 306 420 L-30 420 Z',
          }),
          h('path', {
            className: 'skyj-hill-near',
            d: 'M-30 403 C96 367 198 351 294 366 C392 381 464 406 566 393 C673 379 760 348 854 355 C945 361 1046 389 1220 371 L1220 450 L-30 450 Z',
          })),
        birds,
        motes,
        h('svg', { className: 'skyj-traveler', viewBox: '0 0 128 140' },
          h('path', { className: 'skyj-figure-stroke', d: 'M49 112 L45 132' }),
          h('path', { className: 'skyj-figure-stroke', d: 'M66 112 L70 132' }),
          h('path', { className: 'skyj-figure-fill', d: 'M53 48 C36 58 24 87 14 118 C35 110 60 111 85 118 C80 92 76 64 67 47 Z' }),
          h('path', { className: 'skyj-figure-stroke', d: 'M54 58 Q36 65 24 78' }),
          h('path', { className: 'skyj-figure-stroke', d: 'M60 58 Q84 54 107 38' }),
          h('circle', { className: 'skyj-figure-fill', cx: 60, cy: 32, r: 14 }),
          h('path', { className: 'skyj-figure-fill', d: 'M47 28 C40 26 37 21 36 15 C42 17 46 20 49 24 C51 17 56 12 63 10 C57 17 56 24 60 29 Z' }),
          h('path', { className: 'skyj-figure-rim', d: 'M28 99 C37 92 48 92 57 97 C65 93 72 92 78 96' }),
          h('path', { className: 'skyj-cape-star', d: 'M52 78 L54.7 84.3 L61 87 L54.7 89.7 L52 96 L49.3 89.7 L43 87 L49.3 84.3 Z' }),
          h('circle', { className: 'skyj-hand-light', cx: 109, cy: 36, r: 3.6 }),
          h('path', { className: 'skyj-hand-light', d: 'M109 26 L110.6 34.4 L119 36 L110.6 37.6 L109 46 L107.4 37.6 L99 36 L107.4 34.4 Z' })));
    }

    function SkyJourneyView(props) {
      const t = props.t;
      const session = props.useSession((state) => state);
      const summary = props.useSessions((state) => state.byId[session.sessionId]);
      const title = props.useProjection('title');
      const stats = props.useProjection('sessionStats');
      const usage = props.useProjection('tokenUsage');
      const todos = props.useProjection('todos');
      const outline = props.useProjection('turnOutline');
      const scheme = props.useTheme((state) => state.active.colorScheme);
      const [moodChoice, setMoodChoice] = React.useState(null);
      const [selectedTurn, setSelectedTurn] = React.useState(null);

      React.useEffect(() => { setSelectedTurn(null); }, [session.sessionId]);

      const mood = moodChoice || (scheme === 'light' ? 'dusk' : 'night');
      const allTurns = Array.isArray(outline) ? outline : [];
      const visibleTurns = allTurns.slice(-6);
      const picked = selectedTurn === null ? null : visibleTurns.find((entry) => entry.turn === selectedTurn) || null;
      const activeEntry = picked || visibleTurns[visibleTurns.length - 1] || null;
      const earlierCount = Math.max(0, allTurns.length - visibleTurns.length);
      const projectionTitle = typeof title === 'string' ? title.trim() : '';
      const summaryTitle = summary && typeof summary.displayTitle === 'string' ? summary.displayTitle.trim() : '';
      const heroTitle = projectionTitle || summaryTitle || t('hero.untitled');
      const hasTurns = stats !== undefined || allTurns.length > 0;
      const turnsCount = stats !== undefined ? finite(stats.turns) : allTurns.length;
      const totalTokens = usage
        ? finite(usage.uncachedInputTokens) + finite(usage.outputTokens) + finite(usage.cacheReadTokens) + finite(usage.cacheWriteTokens)
        : 0;
      const totalMs = finite(stats && stats.llmMs) + finite(stats && stats.toolMs);
      const notes = Array.isArray(todos) ? todos : [];
      const doneNotes = notes.reduce((count, item) => count + (item && item.status === 'completed' ? 1 : 0), 0);
      const notesPercent = notes.length > 0 ? Math.round((doneNotes / notes.length) * 100) : 0;
      const tokenValue = usage !== undefined ? compactNumber(totalTokens) : '—';
      const timeValue = stats !== undefined ? formatDuration(t, totalMs) : '—';
      const turnsValue = hasTurns ? groupNumber(turnsCount) : '—';
      const turnsMeta = hasTurns ? t('hero.turns', { count: turnsCount }) : t('hero.turnsPending');

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', {
          className: 'skyj-root',
          'data-conversation-composer-overlay': '',
        },
          h('div', { className: 'skyj-scroll', role: 'region', 'aria-label': t('view.tab'), tabIndex: 0 },
            h('div', { className: 'skyj-shell' },
            h('section', { className: 'skyj-hero', 'data-mood': mood, 'aria-label': t('eyebrow') },
              h(Backdrop),
              h('div', { className: 'skyj-hero-content' },
                h('div', { className: 'skyj-hero-top' },
                  h('div', { className: 'skyj-eyebrow' }, h(StarGlyph, { size: 13 }), h('span', null, t('eyebrow'))),
                  h('div', { className: 'skyj-moods', role: 'group', 'aria-label': t('mood.group') },
                    MOODS.map((value) => h('button', {
                      key: value, type: 'button',
                      className: 'skyj-mood' + (mood === value ? ' is-active' : ''),
                      'aria-pressed': mood === value,
                      title: t('mood.' + value),
                      onClick: () => setMoodChoice(value),
                    }, h('span', { className: 'skyj-mood-dot', 'aria-hidden': true }), t('mood.' + value))))),
                h('div', { className: 'skyj-hero-copy' },
                  h('h2', { className: 'skyj-hero-title' }, heroTitle),
                  h('p', { className: 'skyj-hero-subtitle' }, t('hero.subtitle'))),
                h('div', { className: 'skyj-hero-status' },
                  h('span', { className: 'skyj-status-pill' },
                    h('span', { className: 'skyj-status-dot' + (session.running ? ' is-running' : ''), 'aria-hidden': true }),
                    h('span', null, t(session.running ? 'hero.running' : 'hero.idle'))),
                  h('span', { className: 'skyj-hero-turns' }, turnsMeta)))),
            h('section', { className: 'skyj-stats', 'aria-label': t('stats.label') },
              h(StatCard, {
                icon: 'wings', label: t('stats.wings'), value: turnsValue,
                hint: t('stats.wingsHint'),
              }),
              h(StatCard, {
                icon: 'flame', label: t('stats.fire'), value: tokenValue,
                title: usage !== undefined ? groupNumber(totalTokens) : undefined,
                hint: t('stats.fireHint'),
              }),
              h(StatCard, {
                icon: 'clock', label: t('stats.time'), value: timeValue,
                hint: t('stats.timeHint'),
              })),
            h('div', { className: 'skyj-lower' },
              h('section', { className: 'skyj-card skyj-orbit', 'aria-label': t('orbit.kicker') },
                h('header', { className: 'skyj-card-head' },
                  h('p', { className: 'skyj-kicker' }, t('orbit.kicker')),
                  h('h3', { className: 'skyj-card-title' }, t('orbit.title'))),
                h('p', { className: 'skyj-card-desc' }, t('orbit.desc')),
                activeEntry !== null
                  ? h('div', { className: 'skyj-orbit-body' },
                    h(Constellation, { t, turns: visibleTurns, activeEntry, onPick: setSelectedTurn }),
                    h(TurnDetail, { t, entry: activeEntry }))
                  : h(EmptyState, { t, titleKey: 'orbit.emptyTitle', bodyKey: 'orbit.emptyBody' }),
                earlierCount > 0 ? h('p', { className: 'skyj-orbit-foot' }, t('orbit.earlier', { count: earlierCount })) : null,
                h('p', { className: 'skyj-orbit-foot' }, t('orbit.previewHint'))),
              h(NotesCard, { t, items: notes, done: doneNotes, percent: notesPercent })),
            h('p', { className: 'skyj-foot' }, t('footer'))))));
    }

    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'sky-journey: dictionaries');
        const t = ctx.locale.bind(NS);
        ctx.slots.inject('conversation.view', () => ctx.slots.register({
          name: 'conversation.view',
          id: 'sky-journey',
          order: 20,
          locale: NS,
          label: () => t('view.tab'),
        }, SkyJourneyView));
      },
    };
  },
});
