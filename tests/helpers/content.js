/**
 * Test helpers to inspect content objects and files.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Absolute path of the repository root. Built from the file path rather than
 * with `new URL()`, because jsdom replaces the global URL class in tests.
 */
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** Absolute path of the site/ folder. */
export const SITE_DIR = join(ROOT, 'site');

/**
 * Collects every string found anywhere inside a value (objects, arrays).
 *
 * @param {*} value Any content object.
 * @returns {string[]} All the strings it contains.
 */
export function collectStrings(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectStrings);
  return [];
}

/**
 * Finds the internal links (`[label](#/route/anchor)`) used in content.
 *
 * @param {*} value Any content object.
 * @returns {string[]} The link targets, e.g. "#/roles".
 */
export function internalLinks(value) {
  return collectStrings(value).flatMap((text) => [...text.matchAll(/\]\((#\/[^)]+)\)/g)].map((m) => m[1]));
}

/**
 * Counts the words of every string inside a value.
 *
 * @param {*} value Any content object.
 * @returns {number} The number of words.
 */
export function wordCount(value) {
  return collectStrings(value).join(' ').split(/\s+/).filter(Boolean).length;
}

/**
 * Lists the files under a folder, recursively, as paths relative to the
 * repository root with forward slashes.
 *
 * @param {string} dir Absolute folder path.
 * @returns {string[]} The files.
 */
export function listFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listFiles(path);
    return [relative(ROOT, path).split(sep).join('/')];
  });
}

/**
 * Reads a file of the repository as text.
 *
 * @param {string} path Path relative to the repository root.
 * @returns {string} Its content.
 */
export function readText(path) {
  return readFileSync(join(ROOT, path), 'utf8');
}
