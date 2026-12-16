import {spawnSync} from 'node:child_process';
import {existsSync, mkdtempSync, renameSync, rmSync} from 'node:fs';
import {delimiter, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const protobufRoot = resolve(repoRoot, 'external/otpki-protobuf');
const outputDir = resolve(repoRoot, 'static/openapi');
const specPath = resolve(outputDir, 'otpki.openapi.yaml');

if (!existsSync(resolve(protobufRoot, 'proto/otpki/public'))) {
  console.error(
    'Initialize the protobuf submodule with `git submodule update --init --recursive`.'
  );
  process.exit(1);
}

function run(command, args, env = {}) {
  const result = spawnSync(command, args, {
    cwd: repoRoot,
    stdio: 'inherit',
    env: {
      ...process.env,
      ...env,
      AQUA_ROOT_DIR: resolve(repoRoot, '.tool'),
      PATH: [
        resolve(repoRoot, '.tool/bin'),
        resolve(repoRoot, 'bin'),
        process.env.PATH
      ].join(delimiter)
    }
  });

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(
      `${command} failed with ${result.signal ?? `exit code ${result.status}`}.`
    );
  }
}

run('buf', ['generate', '--template', 'buf.gen.openapi.yaml']);
if (!existsSync(specPath)) {
  console.error(`Expected the generated OpenAPI spec at ${specPath}.`);
  process.exit(1);
}

const workDir = mkdtempSync(resolve(outputDir, '.protos-'));
try {
  const sourcesDir = resolve(workDir, 'sources');
  const archivePath = resolve(workDir, 'otpki-protos.tar.gz');
  run('buf', [
    'export',
    protobufRoot,
    '--all',
    '--path',
    resolve(protobufRoot, 'proto/otpki/public'),
    '--path',
    resolve(protobufRoot, 'proto/otpki/common'),
    '--output',
    sourcesDir
  ]);
  run('buf', ['build', sourcesDir]);
  run('tar', ['-czf', archivePath, '-C', sourcesDir, '.'], {
    COPYFILE_DISABLE: '1'
  });
  renameSync(archivePath, resolve(outputDir, 'otpki-protos.tar.gz'));
} finally {
  rmSync(workDir, {recursive: true, force: true});
}
