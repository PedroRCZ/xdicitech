import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const binDir = resolve(root, 'node_modules', '.bin');
const isWin = process.platform === 'win32';
const tailwindBin = resolve(binDir, isWin ? 'tailwindcss.cmd' : 'tailwindcss');
const esbuildBin = resolve(binDir, isWin ? 'esbuild.cmd' : 'esbuild');

function run(bin, args) {
    execFileSync(bin, args, { stdio: 'inherit', cwd: root });
}

function size(path) {
    return statSync(resolve(root, path)).size;
}

function report(label, src, out) {
    const before = size(src);
    const after = size(out);
    const pct = (((after - before) / before) * 100).toFixed(1);
    console.log(`  ${label}: ${before.toLocaleString()} B -> ${after.toLocaleString()} B (${pct}%)`);
}

console.log('1) Building Tailwind CSS...');
run(tailwindBin, ['-i', 'css/tailwind.input.css', '-o', 'css/tailwind.min.css', '--minify']);

console.log('2) Minifying styles.css...');
run(esbuildBin, [
    'css/styles.css',
    '--minify',
    '--target=chrome110,safari16,firefox115',
    '--outfile=css/styles.min.css'
]);
report('styles.min.css', 'css/styles.css', 'css/styles.min.css');

console.log('3) Minifying JS scripts...');
run(esbuildBin, [
    'js/app.js',
    '--minify',
    '--target=es2020',
    '--outfile=js/app.min.js'
]);
report('app.min.js', 'js/app.js', 'js/app.min.js');

run(esbuildBin, [
    'js/scroll-fx.js',
    '--minify',
    '--target=es2020',
    '--outfile=js/scroll-fx.min.js'
]);
report('scroll-fx.min.js', 'js/scroll-fx.js', 'js/scroll-fx.min.js');

console.log('Build complete.');
