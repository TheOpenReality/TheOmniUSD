export const trainingSummary = 'We collected 5,340 demonstrations across 2,670 layouts with 68 target assets. These two examples were part of the training set.'
export const bowlStacking = 'For bowl stacking, InternW0-Δ Base reduced its offline joint-action error by 16.7% on eight held-out layouts in our simulator. We used TheOmniUSD demonstrations for the first 180 of 720 steps and ran one training seed.'
export const rehearsal = 'Each agent completed 6 of 9 trials with rehearsal, up from 3 of 9. The task required pressing Start with the sweet potato stable within 30 mm of the turntable center.'

function pickupResult(policy: string, task: string, trials: number, control: number, withDataset: number, subscript = '') {
  const scores = [control, withDataset].map(successes => ({
    rate: `${(successes / trials * 100).toFixed(2)}%`,
    count: `${successes}/${trials}`,
  }))
  return { policy, subscript, task, scores }
}

export const pickupResults = [
  pickupResult('π', 'RoboDojo General Pickup', 450, 37, 84, '0.5'),
  pickupResult('ACT', 'Unseen YCB objects', 240, 2, 23),
  pickupResult('ACT', 'Familiar objects in new poses', 93, 12, 21),
]
