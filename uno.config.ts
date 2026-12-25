import {
  defineConfig,
  presetWind4,
  transformerVariantGroup,
} from 'unocss'

const ease = 'cubic-bezier(.2,.8,.2,1)'

export default defineConfig({
  presets: [presetWind4()],
  transformers: [transformerVariantGroup()],

  theme: {
    colors: {
      ink: '#32373e',
      body: '#414850',
      muted: '#626c77',
      link: '#1766aa',
      heading: '#111722',
      accent: '#2753e8',
    },
    font: {
      sans: 'Inter, Arial, sans-serif',
      mono: 'Plex, monospace',
    },
    breakpoint: {
      tiny: '371px',
      article: '701px',
      wide: '761px',
      film: '781px',
      desk: '901px',
    },
    media: {
      laptop: '(min-width: 761px) and (820px < height <= 960px)',
      short: '(min-width: 761px) and (max-height: 820px)',
      compact: '(max-width: 760px) and (max-height: 735px)',
    },
    animation: {
      keyframes: {
        rise: '{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}',
        shine: '{to{background-position:200% 50%}}',
        unfold: '{from{opacity:0;transform:perspective(1100px) rotateX(24deg) translateY(80px) scale(.8)}to{opacity:1;transform:none}}',
      },
      durations: { rise: '.85s', shine: '9s', unfold: '1.1s' },
      timingFns: { rise: ease, shine: 'ease-in-out', unfold: ease },
      counts: { shine: 'infinite' },
      properties: {
        rise: { 'animation-fill-mode': 'backwards' },
        unfold: { 'animation-fill-mode': 'backwards', 'animation-delay': '.13s' },
      },
    },
  },

  preflights: [{
    getCSS: () => `
      @font-face{font-family:Inter;src:url(/assets/fonts/inter.woff2) format('woff2');font-weight:100 900;font-display:swap}
      @font-face{font-family:Plex;src:url(/assets/fonts/plex.woff2) format('woff2');font-display:swap}
    `,
  }],

  shortcuts: {
    'site-body': [
      'bg-white font-sans text-ink text-17px leading-[1.62] tracking-[-.015em] antialiased',
      'lt-article:text-16px [&:has(dialog[open])]:overflow-hidden',
      '[&_:is(a,button):focus-visible]:outline-3px',
      '[&_:is(a,button):focus-visible]:outline-[#38a3d5]',
      '[&_:is(a,button):focus-visible]:outline-offset-4px',
    ].join(' '),
    'site-width': 'mx-auto w-[min(1060px,92%)] lt-article:w-91%',
    'site-link': 'text-link hover:underline underline-offset-4px',
    'report-section': 'mt-68px scroll-mt-28px lt-article:mt-44px',
    'section-title': [
      'text-center text-balance text-34px leading-[1.2] font-640 tracking-[-.043em] mb-18px',
      'lt-article:text-28px lt-article:mb-15px',
    ].join(' '),
    'subheading': 'text-balance text-24px leading-[1.3] font-590 tracking-[-.036em] mb-12px lt-article:text-22px',
    'prose': 'max-w-800px mx-auto',
    'body-copy': 'text-body [&_strong]:font-640 [&_strong]:text-[#272e38]',
    'tab-row': 'flex flex-wrap items-center justify-center mb-24px',
    'tab-button': [
      'cursor-pointer border-b-2px border-transparent text-muted text-16px py-2px',
      'aria-pressed:border-link aria-pressed:text-link aria-pressed:font-550',
    ].join(' '),
    'image-grid': [
      'grid grid-cols-3',
      'lt-article:grid-cols-2 lt-article:gap-10px lt-article:[&>figure:last-child:nth-child(odd)]:col-span-full',
    ].join(' '),
    'caption': 'mx-auto mt-9px text-body text-15px leading-[1.5]',
    'clip-video': 'w-full max-w-none rounded-5px bg-[#16232e]',
    'pair': [
      'grid items-center gap-42px mx-auto mb-52px',
      'lt-desk:gap-25px lt-desk:grid-cols-[1fr_1fr] lt-desk:text-16px',
      'lt-article:grid-cols-1 lt-article:gap-18px lt-article:mt-22px lt-article:mb-32px',
    ].join(' '),
    'results-table': [
      'mt-24px mx-auto mb-10px w-full text-right text-16px tabular-nums leading-[1.4]',
      'lt-article:text-14px',
      '[&_:is(td,th)]:py-10px [&_:is(td,th)]:px-7px',
      'lt-article:[&_:is(td,th)]:py-8px lt-article:[&_:is(td,th)]:px-5px',
      '[&_th]:font-530 [&_th:first-child]:text-left',
      '[&_thead_th]:border-y-1.6px [&_thead_th]:border-[#495056]',
      '[&_tbody_:is(th,td)]:border-b [&_tbody_:is(th,td)]:border-[#dce0e4]',
      '[&_tbody_tr:last-child_:is(th,td)]:border-[#495056]',
      '[&_td:last-child]:font-650 [&_td:last-child]:text-[#0a608e]',
    ].join(' '),
    'sample-size': 'inline-block text-muted text-13px font-400 min-w-58px lt-desk:block',
    'modal': 'm-auto max-w-94vw backdrop:bg-[#111821f2]',
    'player-controls': 'flex items-center justify-between py-10px px-16px gap-12px lt-film:p-8px lt-film:gap-4px',
    'player-button': 'cursor-pointer text-white text-24px leading-[1.2] rounded-5px py-4px px-8px hover:bg-[#2d414f]',
    'hero-link': 'inline-flex items-center justify-center gap-5px hover:opacity-62',
    'hero-icon': 'shrink-0 fill-none stroke-current stroke-1.8 [stroke-linejoin:round] [stroke-linecap:round]',
    'hero-arrow': 'hero-icon group-hover:[transform:translate(2px,-2px)]',
    'plate': [
      'relative isolate block min-w-0 overflow-hidden cursor-pointer text-left',
      'rounded-[clamp(12px,1.2vw,24px)] bg-[#dee2e8] preview-transition',
    ].join(' '),
    'preview-side': [
      'flex-1 [transform:rotateY(var(--tilt))_scale(.94)]',
      '[box-shadow:0_13px_25px_-15px_#1019324d,0_1px_2px_#08091114]',
      'lt-wide:[transform:scaleY(.92)] lt-wide:[backface-visibility:hidden]',
    ].join(' '),
    'chosen': [
      'z-1 [flex:1.48] [transform:translateZ(calc(var(--hero-width)*.02))_scale(1.035)]',
      '[box-shadow:0_30px_45px_-20px_#1019324f,0_5px_10px_-4px_#0c143413]',
      'lt-wide:[flex:6] lt-wide:transform-none',
    ].join(' '),
    'piano-key': [
      'relative block h-full flex-1 border border-[#c2cbe0] rounded-b-2px bg-white',
      '[transition:background_.14s,transform_.3s] lt-wide:min-w-1px lt-wide:border-.5px',
    ].join(' '),
    'black': [
      'after:content-empty after:block after:w-85% after:h-65% after:bg-[#1c2a40]',
      'after:absolute after:left-82% after:z-1 after:-top-1px after:rounded-b-2px',
      'lt-wide:after:min-w-2px',
    ].join(' '),
    'lit': 'bg-[#5379ef] border-[#5379ef] [transform:translateY(3px)] after:bg-[#2043bb]',
  },

  rules: [
    ['bg-spotlight', { background: 'radial-gradient(ellipse 65% 34% at var(--light) 65%, #dfe9fd, transparent), linear-gradient(#fff 8%, #f3f6fd 69%, #fff)' }],
    ['title-gradient', { 'background-image': 'linear-gradient(107deg,#233fab 3%,#2856ed 29%,#53b3e9 46%,#335ede 61%,#233fab 97%)', 'background-size': '200% 100%' }],
    ['preview-transition', { transition: `transform .8s ${ease}, box-shadow .65s, flex .8s ${ease}` }],
    ['video-transition', { transition: `transform 1.2s ${ease}` }],
  ],
})
