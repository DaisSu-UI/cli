import { execFileSync } from "node:child_process";
import { readFileSync, writeSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** pre-push input can map HEAD to both release branches; only destinations matter. */
export function mirrorRefspecs(input) {
  const refs = new Set();
  for (const line of input.trim().split(/\r?\n/)) {
    const [, oid, target] = line.trim().split(/\s+/);
    if (!["refs/heads/main", "refs/heads/developer"].includes(target)) continue;
    if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/i.test(oid ?? "") || /^0+$/.test(oid))
      continue;
    refs.add(`${oid}:${target}`);
  }
  return [...refs];
}
function config(name) {
  try {
    return execFileSync("git", ["config", "--get", name], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return "";
  }
}
/** Mirror errors are reported separately; they never veto the GitHub push. */
export function mirrorLocalPush(
  remote,
  input,
  {
    readConfig = config,
    push = (target, refs) =>
      execFileSync("git", ["push", "--no-follow-tags", target, ...refs], {
        stdio: ["ignore", "inherit", "inherit"],
        timeout: 20000,
        env: {
          ...process.env,
          DAISU_SKIP_GITLAB_MIRROR: "1",
          GIT_SSH_COMMAND:
            process.env.GIT_SSH_COMMAND ||
            "ssh -o BatchMode=yes -o ConnectTimeout=10 -o ServerAliveInterval=5 -o ServerAliveCountMax=1",
        },
      }),
    report = (message) => writeSync(2, `${message}\n`),
  } = {},
) {
  if (remote !== readConfig("daisu.githubRemote")) return { status: "skipped" };
  const refs = mirrorRefspecs(input);
  if (!refs.length) return { status: "skipped" };
  const target = readConfig("daisu.gitlabMirrorRemote");
  if (!target || target === remote) {
    report("GitLab 本地镜像目标未正确配置，跳过镜像；GitHub 推送继续。");
    return { status: "unconfigured" };
  }
  try {
    push(target, refs);
    return { status: "mirrored", refs };
  } catch {
    report(
      "GitLab 本地镜像未同步成功；请检查本机 SSH、网络或分支历史。GitHub 推送与 npm 发布继续。",
    );
    return { status: "failed", refs };
  }
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  if (process.env.DAISU_SKIP_GITLAB_MIRROR !== "1") {
    try {
      mirrorLocalPush(process.argv[2], readFileSync(0, "utf8"));
    } catch {
      writeSync(2, "本地镜像检查失败，GitHub 推送继续。\n");
    }
  }
}
