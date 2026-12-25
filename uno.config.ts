import {
  defineConfig,
  presetWind4,
  transformerVariantGroup,
} from 'unocss'

const ease = 'cubic-bezier(.2,.8,.2,1)'

export default defineConfig({
  presets: [presetWind4()],
  safelist: ['animate-reveal'],
  transformers: [transformerVariantGroup()],

  theme: {
    colors: {
      ink: '#252933',
      body: '#414752',
      muted: '#5e6675',
      link: '#145ac2',
      heading: '#131722',
      accent: '#2456dc',
      surface: '#f3f5f8',
    },
    font: {
      sans: 'Inter, Arial, sans-serif',
      mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, Plex, monospace',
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
        rise: '{from{opacity:0;transform:translateY(12px)}}',
        reveal: '{from{opacity:.18;transform:translateY(10px)}to{opacity:1;transform:none}}',
        shine: '{50%{background-position:100% 50%}}',
        unfold: '{from{opacity:0;transform:translateY(24px) scale(.97)}}',
        modal: '{from{opacity:0;transform:scale(.975)}}',
      },
      durations: { rise: '.65s', reveal: '.5s', shine: '12s', unfold: '.8s', modal: '.28s' },
      timingFns: { rise: ease, reveal: ease, shine: 'ease-in-out', unfold: ease, modal: ease },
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
      @font-face{font-family:Inter;src:url(/assets/fonts/inter-greek.woff2) format('woff2');font-weight:100 900;font-display:swap;unicode-range:U+0370-03FF}
      @font-face{font-family:Plex;src:url(/assets/fonts/plex.woff2) format('woff2');font-display:swap}
      @media (prefers-reduced-motion:no-preference){
        html{scroll-behavior:smooth}
        dialog::backdrop{animation:dim .24s ease-out}
        @keyframes dim{from{background-color:transparent}}
      }
      @media (prefers-reduced-transparency:reduce), (prefers-contrast:more){
        .modal::backdrop{background:#323234!important}
        .media-badge, .preview-side .preview-play{background-color:#171a21}
      }
      @media (forced-colors:active){
        button:is([aria-pressed="true"],[aria-current="true"]){outline:2px solid Highlight}
      }
      @media (prefers-reduced-motion:reduce){
        .site-body *, .site-body *::before, .site-body *::after{transition:none!important;animation:none!important}
      }
    `,
  }],

  shortcuts: {
    'site-body': [
      'bg-white font-sans text-ink text-17px leading-[1.62] tracking-[-.015em] antialiased',
      'lt-article:text-16px [&:has(dialog[open])]:overflow-hidden',
      '[&_:is(a,button):focus-visible]:outline-3px',
      '[&_:is(a,button):focus-visible]:outline-[#2481ef]',
      '[&_:is(a,button):focus-visible]:outline-offset-3px',
    ].join(' '),
    'site-width': 'mx-auto w-[min(1060px,92%)] lt-article:w-91%',
    'site-link': 'text-link underline-offset-4px hover:underline hover:text-accent transition-colors duration-200',
    'pressable': 'cursor-pointer control-transition motion-safe:active:scale-97 active:duration-90',
    'primary-action': [
      'pressable inline-flex items-center justify-center gap-9px rounded-full bg-heading text-white',
      'px-21px min-h-46px text-14px leading-[1.25] font-550 tracking-[-.015em]',
      'shadow-[0_2px_5px_#121b3321] hover:bg-accent hover:shadow-[0_5px_14px_#2456dc30]',
      'lt-wide:min-h-44px lt-wide:px-18px',
    ].join(' '),
    'soft-action': [
      'pressable inline-flex items-center justify-center gap-6px rounded-full bg-surface text-heading',
      'font-550 px-16px min-h-36px hover:bg-[#e8eefb] hover:text-accent',
    ].join(' '),
    'external-arrow': 'size-1em inline-block align-[-.12em] transition-transform duration-250 motion-safe:group-hover:[transform:translate(1.5px,-1.5px)]',
    'report-section': 'mt-68px scroll-mt-28px lt-article:mt-44px',
    'section-title': [
      'text-center text-balance text-34px leading-[1.2] font-640 tracking-[-.043em] mb-18px',
      'lt-article:text-28px lt-article:mb-15px',
    ].join(' '),
    'subheading': 'text-balance text-24px leading-[1.3] font-590 tracking-[-.036em] mb-12px lt-article:text-22px',
    'prose': 'max-w-800px mx-auto',
    'body-copy': 'text-body [&_strong]:font-640 [&_strong]:text-[#272e38]',
    'image-grid': [
      'grid grid-cols-3',
      'lt-article:grid-cols-2 lt-article:gap-10px lt-article:[&>figure:last-child:nth-child(odd)]:col-span-full',
    ].join(' '),
    'caption': 'mx-auto mt-9px text-body text-15px leading-[1.5]',
    'media-corner': 'rounded-12px lt-article:rounded-10px',
    'media-badge': 'absolute grid size-32px place-items-center text-white bg-[#101827a8] rounded-full backdrop-blur-8px',
    'clip-video': 'w-full max-w-none media-corner bg-[#16232e]',
    'pair': [
      'grid items-center gap-42px mx-auto mb-52px',
      'lt-desk:gap-25px lt-desk:grid-cols-[1fr_1fr] lt-desk:text-16px',
      'lt-article:grid-cols-1 lt-article:gap-18px lt-article:mt-22px lt-article:mb-32px',
    ].join(' '),
    'modal': 'm-auto max-w-94vw backdrop:bg-black/45',
    'player-button': [
      'pressable grid place-items-center size-40px rounded-full text-[#414145] bg-white',
      'shadow-[0_2px_12px_#0002] hover:text-heading hover:bg-[#f5f5f7] active:bg-[#e8e8ed]',
      'after:(content-empty absolute -inset-2px)',
    ].join(' '),
    'hero-link': 'inline-flex items-center justify-center min-h-40px gap-5px transition-colors duration-200 hover:text-accent',
    'plate': [
      'relative isolate block min-w-0 overflow-hidden cursor-pointer text-left',
      'rounded-[clamp(16px,1.55vw,26px)] bg-[#e4e8ef] preview-transition',
    ].join(' '),
    'preview-side': [
      'flex-1 [transform:rotateY(var(--tilt))_scale(.94,.9)]',
      '[box-shadow:0_13px_25px_-15px_#1019324d,0_1px_2px_#08091114]',
      'lt-wide:[transform:scaleY(.92)] lt-wide:rounded-12px',
    ].join(' '),
    'chosen': [
      'z-1 [flex:1.55]',
      '[box-shadow:0_22px_38px_-18px_#10193247,0_3px_8px_-3px_#0c14341c]',
      'lt-wide:[flex:6]',
    ].join(' '),
    'preview-label': [
      'absolute inset-x-0 bottom-0 flex items-center justify-between gap-10px p-6%',
      'text-white text-[clamp(16px,min(1.55vw,2.4vh),26px)] tracking-[-.035em] font-560',
      'lt-wide:(whitespace-nowrap transition-opacity duration-100) lt-tiny:text-14px wide:lt-desk:(text-14px gap-6px p-5%)',
      'lt-wide:group-[.preview-side]:opacity-0 lt-wide:group-[.chosen]:(duration-250 delay-200)',
    ].join(' '),
    'preview-play': [
      'grid shrink-0 size-1.95em place-items-center rounded-full text-white',
      'bg-[#10182740] backdrop-blur-8px group-[.chosen]:(text-heading bg-white)',
      '[transition:background-color_.3s,color_.3s,scale_.3s]',
      'motion-safe:group-hover:scale-106 motion-safe:group-active:scale-92',
    ].join(' '),
    'piano-key': [
      'relative block h-full flex-1 border border-[#c2cbe0] rounded-b-2px bg-white',
      '[transition:background_.14s,transform_.3s] lt-wide:min-w-1px lt-wide:border-.5px',
      '[&.lit]:(bg-[#5379ef] border-[#5379ef] after:bg-[#2043bb])',
      'motion-safe:[&.lit]:[transform:translateY(3px)]',
    ].join(' '),
    'black': [
      'after:content-empty after:block after:w-85% after:h-65% after:bg-[#1c2a40]',
      'after:absolute after:left-82% after:z-1 after:-top-1px after:rounded-b-2px',
      'lt-wide:after:min-w-2px',
    ].join(' '),
  },

  rules: [
    ['bg-spotlight', { background: 'linear-gradient(#fff 8%, #f3f6fc 69%, #fff)' }],
    ['control-transition', { transition: `scale .28s ${ease}, color .2s, background-color .2s, box-shadow .28s` }],
    ['title-gradient', { 'background-image': 'linear-gradient(107deg,#233fab 3%,#2856ed 29%,#53b3e9 46%,#335ede 61%,#233fab 97%)', 'background-size': '200% 100%' }],
    ['preview-transition', { transition: `transform .62s ${ease}, box-shadow .5s, flex-grow .62s ${ease}, border-radius .4s` }],
    ['video-transition', { transition: `transform .8s ${ease}` }],
  ],
})
