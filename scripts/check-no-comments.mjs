import { readdir, readFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'espree'

const ROOT = new URL('../', import.meta.url)
const TARGETS = ['src', 'vite.config.js', 'eslint.config.js']
const SOURCE_FILE = /\.(js|jsx|mjs)$/

async function collectFiles(path) {
  const entries = await readdir(path, { withFileTypes: true }).catch(() => null)
  if (!entries) return [path]
  const nested = await Promise.all(entries.map((entry) => collectFiles(join(path, entry.name))))
  return nested.flat()
}

function findComments(source) {
  const { comments } = parse(source, {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    comment: true,
    loc: true,
  })
  return comments
}

const rootPath = fileURLToPath(ROOT)
const files = (await Promise.all(TARGETS.map((target) => collectFiles(join(rootPath, target)))))
  .flat()
  .filter((file) => SOURCE_FILE.test(file))

const violations = (
  await Promise.all(
    files.map(async (file) => {
      const comments = findComments(await readFile(file, 'utf8'))
      return comments.map((comment) => `${relative(rootPath, file)}:${comment.loc.start.line}`)
    }),
  )
).flat()

if (violations.length > 0) {
  process.stderr.write(`Comments are not allowed:\n${violations.join('\n')}\n`)
  process.exit(1)
}

process.stdout.write(`No comments found in ${files.length} files.\n`)
