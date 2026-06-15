import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import less from 'less'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')

async function compileLessToCss(inputFile, outputFile) {
  const absInput = path.resolve(projectRoot, inputFile)
  const absOutput = path.resolve(projectRoot, outputFile)
  const inputDir = path.dirname(absInput)

  const lessSource = await fs.readFile(absInput, 'utf8')
  const result = await less.render(lessSource, {
    filename: absInput,
    paths: [inputDir],
    javascriptEnabled: true,
  })

  await fs.mkdir(path.dirname(absOutput), { recursive: true })
  await fs.writeFile(
    absOutput,
    `/* AUTO-GENERATED: do not edit directly.
   Source: ${inputFile}
*/\n${result.css}\n`,
    'utf8'
  )
}

await compileLessToCss('src/style/global.less', 'src/style/__generated__/global.css')
await compileLessToCss('src/style/skin.less', 'src/style/__generated__/skin.css')

