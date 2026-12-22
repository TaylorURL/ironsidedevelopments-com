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
        slab: token('slab'),
        ink: { DEFAULT: token('ink'), hover: token('ink-hover'), body: token('ink-body'), muted: token('ink-muted'), line: token('ink-line') },
        night: { DEFAULT: token('night'), raised: token('night-raised'), sky: token('night-sky'), body: token('night-body'), line: token('night-line') },
        brass: token('brass'),
        vis: { DEFAULT: token('vis'), hover: token('vis-hover') },
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['Libre Franklin', 'Libre Franklin Fallback', 'system-ui', 'sans-serif'],
        display: ['Noto Serif Display Condensed', 'Georgia', 'serif'],
      },
      minHeight: { control: token('control-height') },
      minWidth: { control: token('control-height') },
      spacing: { header: token('header-height'), gutter: token('gutter') },
      maxWidth: { prose: '66ch' },
    },
  },
  plugins: [],
};
