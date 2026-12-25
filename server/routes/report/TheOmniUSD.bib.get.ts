import { defineEventHandler, setResponseHeader } from 'h3'
import { citation } from '#shared/project'

export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'application/x-bibtex; charset=utf-8')
  return `${citation}\n`
})
