import { useRuntimeConfig } from '#app'

export function useSitePath() {
  const { baseURL } = useRuntimeConfig().app
  return (path: string) => `${baseURL}${path}`
}
