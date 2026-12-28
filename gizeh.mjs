import {readFile} from 'node:fs/promises'
import {deepStrictEqual} from 'node:assert/strict'
import {readInputs} from './src/rasters.mjs'
import {search, controls, localDrop} from './src/relief.mjs'

const [grid, source] = await readInputs()
const runs = [300,360,450,600,750,900].map(width => search(grid,width))
const actual = {
  search: runs.map(run => run.summary),
  drops: runs.slice(0,2).map(({summary,peaks}) => ({
    width: summary.width,
    metres: peaks.map(p => localDrop(grid,p)).sort((a,b) => a-b)
  })),
  controls: controls(grid,source)
}
console.table(actual.search)
console.table(actual.drops)
console.table(actual.controls)
const expected = JSON.parse(await readFile(new URL('./results/gizeh-01.json',import.meta.url), 'utf8'))
deepStrictEqual(actual,expected)
console.log('Gizeh 01 · Alle Referenzwerte stimmen überein.')
