/* ============================================================
   POLE POSITION — Tailwind Preset
   v2.0.0  ·  "Midnight + Checkered"  ·  Source of truth: brand/tokens.json
   ------------------------------------------------------------
   Usage (tailwind.config.js):
     module.exports = { presets: [require('./brand/tailwind.preset.js')] }
   Classes: bg-pp-midnight, text-pp-gold-500, font-display,
   rounded-pp-card, shadow-pp-glow-gold, bg-pp-gold (gradient),
   bg-pp-checker (pattern; set bg-[length:8px_8px] or larger)
   ============================================================ */

module.exports = {
  theme: {
    extend: {
      colors: {
        pp: {
          midnight:     '#05060A',
          pitlane:      '#0B0F17',
          panel:        '#101525',
          'panel-soft': '#151B2B',
          border:       '#252C40',
          'flag-white': '#F4F7FB',
          'flag-black': '#0A0A0A',
          gold:   { 200:'#F2D383', 500:'#D6A84F', 700:'#8D6424' },
          magenta:'#FF2BD6',
          cyan:   '#00E7FF',
          danger: '#FF3B4A',
          success:'#40FFB0',
          text:   { DEFAULT:'#F4F7FB', chrome:'#C7CDD8', muted:'#8B95AA', 'wordmark-silver':'#EDEFF3' },
        },
      },
      fontFamily: {
        display: ['Rajdhani', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['IBM Plex Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'pp-gold':     'linear-gradient(135deg, #F2D383 0%, #D6A84F 48%, #8D6424 100%)',
        'pp-card':     'linear-gradient(180deg, rgba(16,21,37,0.96), rgba(11,15,23,0.94))',
        'pp-hairline': 'linear-gradient(90deg, rgba(255,43,214,0.6), rgba(214,168,79,0.7), rgba(0,231,255,0.6))',
        'pp-checker':  'repeating-conic-gradient(#0A0A0A 0 25%, #F4F7FB 0 50%)',
        'pp-page':     'radial-gradient(circle at 20% 0%, rgba(255,43,214,0.14), transparent 32%), radial-gradient(circle at 90% 10%, rgba(0,231,255,0.12), transparent 34%), linear-gradient(180deg, #05060A 0%, #080A12 100%)',
      },
      backgroundSize: { 'pp-checker': '8px 8px' },
      borderRadius: { 'pp-sm':'8px', 'pp-md':'12px', 'pp-card':'24px' },
      boxShadow: {
        'pp-card':      '0 18px 60px rgba(0,0,0,0.45)',
        'pp-glow-gold': '0 0 26px rgba(214,168,79,0.26)',
        'pp-glow-cyan': '0 0 24px rgba(0,231,255,0.28)',
      },
    },
  },
};
