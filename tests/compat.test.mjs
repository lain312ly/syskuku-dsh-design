import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { GITHUB_REPOSITORY, INSTALL_COMMAND } from '../index.js'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const clientSrc = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const patchYml = readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8')

test('manifest declares DSH 0.4 compatible engine range and matching client export', () => {
  assert.equal(pkg.engines.dsh, '>=0.3.0-rc.1 <0.5.0')
  assert.equal(pkg.dsh.client.platform, 'web')
  assert.ok(pkg.exports['./client'])
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-sidebar-right'))
})

test('version, update repository and install command stay consistent across host and client', () => {
  assert.ok(clientSrc.includes(`const DESIGN_APP_VERSION = '${pkg.version}'`))
  assert.equal(GITHUB_REPOSITORY, 'lain312ly/syskuku-dsh-design')
  assert.equal(INSTALL_COMMAND, `pnpm add github:${GITHUB_REPOSITORY}`)
  assert.ok(clientSrc.includes(INSTALL_COMMAND))
  assert.ok(patchYml.includes(`repository: ${GITHUB_REPOSITORY}`))
  assert.ok(!clientSrc.includes('github:syskuku/syskuku-dsh-design'))
})