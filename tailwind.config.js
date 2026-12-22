// Every color resolves to a custom property in src/styles/index.css; no color values live here.
const token = (name) => `var(--${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  future: {
    // Keeps a tap on a touch screen from leaving a hover state stuck on.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        paper: token('paper'),
        slab: { DEFAULT: token('slab'), soft: token('slab-soft') },
        ink: { DEFAULT: token('ink'), body: token('ink-body'), muted: token('ink-muted') },
        night: { DEFAULT: token('night'), raised: token('night-raised'), body: token('night-body'), line: token('night-line') },
        line: { DEFAULT: token('line'), field: token('line-field') },
        brass: { DEFAULT: token('brass'), deep: token('brass-deep') },
        vis: { DEFAULT: token('vis'), hover: token('vis-hover') },
        danger: { DEFAULT: token('danger'), surface: token('danger-surface') },
      },
      fontFamily: {
        sans: ['Libre Franklin', 'Libre Franklin Fallback', 'system-ui', 'sans-serif'],
        display: ['Noto Serif Display Condensed', 'Georgia', 'serif'],
      },
      minHeight: { control: token('control-height') },
      minWidth: { control: token('control-height') },
      spacing: { header: token('header-height') },
      maxWidth: { prose: '66ch' },
    },
  },
  plugins: [],
};
