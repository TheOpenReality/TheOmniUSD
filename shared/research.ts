export const trainingSummary = 'We collected 5,340 demonstrations across 2,670 layouts with 68 target assets. These two examples were part of the training set.'
export const rehearsal = 'Each agent completed 6 of 9 trials with rehearsal, up from 3 of 9. The task required pressing Start with the sweet potato stable within 30 mm of the turntable center.'

interface PolicyPlot {
  policy: string
  subscript?: string
  task: string
  caption: string
  scale: number
  reference?: { rate: number, url: string }
  legend?: string[]
  groups: { label: string, rates: string[] }[]
}

// Keep the displayed precision of each rate from Figure 7 in both HTML and Markdown.
export const policyPlots: PolicyPlot[] = [
  {
    policy: 'π',
    subscript: '0.5',
    task: 'Named pickup',
    caption: 'TheOmniUSD demonstrations',
    scale: 25,
    reference: {
      rate: 12,
      url: 'https://robodojo-benchmark.com/leaderboard/rollouts/Pi_05?bench=sim&task=general_pickup',
    },
    groups: [
      { label: 'Control', rates: ['8.22'] },
      { label: '1,400', rates: ['16.00'] },
      { label: '5,340', rates: ['18.67'] },
    ],
  },
  {
    policy: 'ACT',
    task: 'Single-object pickup',
    caption: 'YCB test split',
    scale: 25,
    legend: ['YCB first', 'TheOmniUSD first'],
    groups: [
      { label: 'Unseen objects', rates: ['0.83', '9.58'] },
      { label: 'New poses', rates: ['12.90', '22.58'] },
    ],
  },
  {
    policy: 'InternW0-Δ',
    task: 'Bowl stacking',
    caption: 'Share of TheOmniUSD training windows',
    scale: 50,
    reference: {
      rate: 17.33,
      url: 'https://robodojo-benchmark.com/leaderboard/rollouts/InternW0_delta?bench=sim&task=stack_bowls_random',
    },
    groups: [
      { label: 'Control', rates: ['0'] },
      { label: '10%', rates: ['44'] },
      { label: '25%', rates: ['48'] },
    ],
  },
]

export const figureNote = 'Bars show local success rates (SR). Gray indicates the control and blue indicates training with TheOmniUSD demonstrations. Orange dashed lines show the official RoboDojo success rates for the corresponding tasks.'
export const bowlStacking = 'For InternW0-Δ, we replaced 25% of the training windows with TheOmniUSD pickup and stacking demonstrations. On 25 matched layouts, the mixed policy succeeded in **48%** of trials, the released checkpoint in 32% and the RoboDojo-only control in 0%. On 10 new layouts, the same mixed policy and released checkpoint each scored 30%, while the control remained at 0%.'
