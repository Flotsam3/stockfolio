import { execa } from "execa";

export async function prepare(_config, { cwd, env, stdout, stderr, logger, nextRelease: { version } }) {
  logger.log("Write version %s to package.json and package-lock.json", version);
  const npmVersion = execa("npm", ["version", version, "--no-git-tag-version", "--allow-same-version"], { cwd, env });
  npmVersion.stdout.pipe(stdout, { end: false });
  npmVersion.stderr.pipe(stderr, { end: false });
  await npmVersion;
}
