import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { generationFor, mergeAssets, readHistory, requireName, writeHistory } from './retained-assets.mjs';

export const DATA_MANIFEST_NAME = 'data-generations.json';
const revisionName = /^[a-f0-9]{16}$/;
const solutionName = /^\d+-[a-f0-9]{16}\.json$/;
const immutablePath = /^(?:logic\/lessons\/[a-f0-9]{16}\/[^/]+\.json|solutions\/\d+-[a-f0-9]{16}\.json|catalog\/[a-f0-9]{16}\/\d+\.json)$/;

function requireDataName(name) {
  requireName(name);
  if (!immutablePath.test(name)) throw new Error(`Not an immutable data path: ${name}`);
}

function entries(directory) {
  const stat = lstatSync(directory, { throwIfNoEntry: false });
  if (!stat) return [];
  if (!stat.isDirectory()) throw new Error(`Data directory is not a regular directory: ${directory}`);
  return readdirSync(directory, { withFileTypes: true });
}

export function readImmutableData(outputDirectory) {
  const assets = new Map();
  function add(name) {
    requireDataName(name);
    const source = path.join(outputDirectory, name);
    if (!lstatSync(source).isFile()) throw new Error(`Data is not a regular file: ${name}`);
    assets.set(name, readFileSync(source));
  }
  // Validate each ancestor before descending so a symlink cannot redirect reads
  // or later restoration writes outside the generated output directory.
  const logic = path.join(outputDirectory, 'logic');
  const logicStat = lstatSync(logic, { throwIfNoEntry: false });
  if (logicStat && !logicStat.isDirectory()) throw new Error('Logic data directory is not a regular directory');
  const lessons = path.join(logic, 'lessons');
  for (const revision of entries(lessons)) {
    if (!revisionName.test(revision.name)) continue;
    for (const file of entries(path.join(lessons, revision.name))) {
      if (file.name.endsWith('.json')) add(`logic/lessons/${revision.name}/${file.name}`);
    }
  }
  for (const file of entries(path.join(outputDirectory, 'solutions'))) {
    if (solutionName.test(file.name)) add(`solutions/${file.name}`);
  }
  for (const revision of entries(path.join(outputDirectory, 'catalog'))) {
    if (!revisionName.test(revision.name)) continue;
    for (const file of entries(path.join(outputDirectory, 'catalog', revision.name))) {
      if (/^\d+\.json$/.test(file.name)) add(`catalog/${revision.name}/${file.name}`);
    }
  }
  return assets;
}

const dataProfile = {
  readFiles: readImmutableData,
  manifestName: DATA_MANIFEST_NAME,
  validateName: requireDataName,
  directoryPrefix: '',
};

export function readDataHistory(outputDirectory) {
  const manifestPath = path.join(outputDirectory, DATA_MANIFEST_NAME);
  const stat = lstatSync(manifestPath, { throwIfNoEntry: false });
  if (!stat) return readHistory(outputDirectory, dataProfile);
  if (!stat.isFile()) throw new Error(`Retention manifest is not a regular file: ${manifestPath}`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const tracksCatalog = Array.isArray(manifest.generations) && manifest.generations.some(generation =>
    Array.isArray(generation?.files) && generation.files.some(name => typeof name === 'string' && name.startsWith('catalog/')));
  if (tracksCatalog) return readHistory(outputDirectory, dataProfile);

  // Before catalog retention was introduced, these files existed alongside a
  // manifest covering only lessons and solutions. Validate that manifest exactly
  // as before, then seed the previously untracked catalog into its newest group.
  const assets = readImmutableData(outputDirectory);
  const history = readHistory(outputDirectory, {
    ...dataProfile,
    readFiles: () => new Map([...assets].filter(([name]) => !name.startsWith('catalog/'))),
  });
  const catalog = new Map([...assets].filter(([name]) => name.startsWith('catalog/')));
  if (!catalog.size) return history;
  const latest = new Map((history.generations[0]?.files || []).map(name => [name, history.assets.get(name)]));
  return {
    assets,
    generations: [generationFor(mergeAssets(latest, catalog)), ...history.generations.slice(1)],
  };
}

export function retainPreviousData(outputDirectory, history) {
  const current = readImmutableData(outputDirectory);
  const generations = current.size ? [generationFor(current), ...history.generations] : history.generations;
  return writeHistory(outputDirectory, mergeAssets(current, history.assets), generations, dataProfile);
}

// Old JavaScript modules contain immutable JSON URLs. Keep their data available
// without retaining stale indexes, other public files, or the entire public dir.
export function retainDeployedData() {
  let outputDirectory;
  let history;
  return {
    name: 'retain-deployed-data',
    apply: 'build',
    configResolved(config) {
      outputDirectory = path.resolve(config.root, config.build.outDir);
    },
    buildStart() {
      history = readDataHistory(outputDirectory);
    },
    writeBundle: {
      order: 'post',
      sequential: true,
      handler() {
        const result = retainPreviousData(outputDirectory, history);
        this.info(`Kept ${result.generations} immutable data generations; restored ${result.restored} files for open tabs.`);
      },
    },
  };
}
