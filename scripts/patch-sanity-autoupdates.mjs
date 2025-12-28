import fs from 'node:fs'
import path from 'node:path'

/**
 * Sanity v5.0.1 (and some early v5 builds) contain a bug in the auto-updates
 * build check where `semver.coerce(semver.parse(version))` fails and throws:
 * "Failed to parse installed version for [object Object]".
 *
 * This patch makes the check coerce the *string* version instead.
 *
 * Safe to run multiple times.
 */

const target = path.join(
  process.cwd(),
  'node_modules',
  'sanity',
  'lib',
  '_chunks-es',
  'shouldAutoUpdate.js',
)

if (!fs.existsSync(target)) {
  // Nothing to do (e.g. sanity not installed yet)
  process.exit(0)
}

const src = fs.readFileSync(target, 'utf8')

const from =
  'const resolvedVersion = await getRemoteResolvedVersion(fetchFn, getModuleUrl(pkg)), manifestPath = resolveFrom.silent(workDir, path.join(pkg.name, "package.json")), manifestVersion = dependencies[pkg.name], installed = semver.coerce(manifestPath ? semver.parse((await readPackageManifest(manifestPath)).version) : semver.coerce(manifestVersion));'

const to =
  'const resolvedVersion = await getRemoteResolvedVersion(fetchFn, getModuleUrl(pkg)), manifestPath = resolveFrom.silent(workDir, path.join(pkg.name, "package.json")), manifestVersion = dependencies[pkg.name], installed = semver.coerce(manifestPath ? (await readPackageManifest(manifestPath)).version : manifestVersion);'

if (src.includes(to)) {
  process.exit(0)
}

if (!src.includes(from)) {
  console.warn(
    '[patch-sanity-autoupdates] Expected Sanity auto-updates snippet not found; skipping patch.',
  )
  process.exit(0)
}

fs.writeFileSync(target, src.replace(from, to), 'utf8')
console.log('[patch-sanity-autoupdates] Patched Sanity auto-updates version parsing.')


