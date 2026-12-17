import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { rcompare } from "semver";

export function preparePackagedData(root) {
  const source = join(root, "data");
  const target = join(root, "dist/data");
  const index = JSON.parse(readFileSync(join(source, "versions.json"), "utf8"));
  const versions = [...index.versions].sort(rcompare).slice(0, 2);
  const snapshots = new Set(versions.map((version) => version + ".json"));

  mkdirSync(target, { recursive: true });
  for (const name of readdirSync(target)) {
    if (name !== "versions.json" && !snapshots.has(name))
      unlinkSync(join(target, name));
  }
  for (const name of snapshots)
    copyFileSync(join(source, name), join(target, name));

  const digests = Object.fromEntries(
    versions.map((version) => [version, index.digests[version]]),
  );
  writeFileSync(
    join(target, "versions.json"),
    JSON.stringify({ latest: versions[0], versions, digests }, null, 2) + "\n",
  );
}
