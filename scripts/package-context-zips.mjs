import { readdir, mkdir, rm } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import path from 'node:path'

const root = process.cwd()
const contextRoot = path.join(root, 'context')
const outputRoot = path.join(root, 'public', 'downloads')

async function listDirectories(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true })
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name)
}

function ensureZipCommand() {
  const result = spawnSync('zip', ['-v'], { stdio: 'ignore' })
  if (result.error || result.status !== 0) {
    throw new Error('`zip` command not found. Please install zip before packaging.')
  }
}

function zipDirectory(categoryPath, directoryName, outputFilePath) {
  const result = spawnSync('zip', ['-r', '-q', outputFilePath, directoryName], {
    cwd: categoryPath,
    stdio: 'inherit'
  })

  if (result.error || result.status !== 0) {
    throw new Error(`zip failed for ${directoryName}`)
  }
}

async function main() {
  ensureZipCommand()

  await rm(outputRoot, { recursive: true, force: true })
  await mkdir(outputRoot, { recursive: true })

  const categories = await listDirectories(contextRoot)
  let archiveCount = 0

  for (const category of categories) {
    const categoryPath = path.join(contextRoot, category)
    const packageDirs = await listDirectories(categoryPath)

    if (!packageDirs.length) continue

    const categoryOutputPath = path.join(outputRoot, category)
    await mkdir(categoryOutputPath, { recursive: true })

    for (const packageDir of packageDirs) {
      const outputFilePath = path.join(categoryOutputPath, `${packageDir}.zip`)
      zipDirectory(categoryPath, packageDir, outputFilePath)
      archiveCount += 1
    }
  }

  console.log(`Packaged ${archiveCount} folders into ${path.relative(root, outputRoot)}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
