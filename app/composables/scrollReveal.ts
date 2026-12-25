import { useEventListener, useIntersectionObserver } from '@vueuse/core'
import { type MaybeRefOrGetter, toValue } from 'vue'
import { useReducedMotion } from '~/composables/media'

export function useScrollReveal(content: MaybeRefOrGetter<HTMLElement | null>) {
  const reducedMotion = useReducedMotion()

  useIntersectionObserver(() => {
    const root = toValue(content)
    if (!root || reducedMotion.value) return []
    return Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
      .filter(block => block.getBoundingClientRect().top >= window.innerHeight)
  }, (entries, observer) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      if (boundingClientRect.top >= window.innerHeight * 0.7 && !target.matches(':target, :focus-within'))
        target.classList.add('animate-reveal')
    }
  }, { rootMargin: '0px 0px 8px' })

  useEventListener(content, ['animationend', 'animationcancel'], (event) => {
    if (event.animationName === 'reveal' && event.target instanceof Element)
      event.target.classList.remove('animate-reveal')
  })
}
