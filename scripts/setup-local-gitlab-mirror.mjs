import { execFileSync } from "node:child_process";
import { chmodSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
const root = fileURLToPath(new URL("../", import.meta.url));
const git = (...args) =>
  execFileSync("git", args, {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  }).trim();
const optional = (...args) => {
  try {
    return git(...args);
  } catch {
    return "";
  }
};
if (process.env.CI && !/^(false|0)$/i.test(process.env.CI)) {
  console.log("CI 不安装本地 GitLab 镜像 hook。");
} else {
  const { values } = parseArgs({
    options: { github: { type: "string" }, gitlab: { type: "string" } },
  });
  if (git("rev-parse", "--show-toplevel") !== resolve(root))
    throw Error("只在当前源码仓库安装 hook。");
  const hooks = optional("config", "--get", "core.hooksPath");
  if (hooks && hooks !== ".githooks")
    throw Error("已有自定义 hooksPath，未覆盖；请先合并现有 hook。");
  if (!hooks && existsSync(resolve(root, ".git/hooks/pre-push")))
    throw Error("已有 pre-push hook，未覆盖；请先合并现有 hook。");
  const remotes = git("remote").split("\n").filter(Boolean);
  const github =
    values.github ||
    remotes.find((name) =>
      /(?:github\.com|github-new)[:/]/i.test(git("remote", "get-url", name)),
    );
  const gitlab =
    values.gitlab ||
    remotes.find((name) =>
      /git\.zilueit\.com[:/]/i.test(git("remote", "get-url", name)),
    );
  if (
    !github ||
    !gitlab ||
    github === gitlab ||
    !remotes.includes(github) ||
    !remotes.includes(gitlab)
  )
    throw Error(
      "需要不同的 GitHub / GitLab remote；可指定 --github 和 --gitlab。",
    );
  chmodSync(resolve(root, ".githooks/pre-push"), 0o755);
  git("config", "--local", "daisu.githubRemote", github);
  git("config", "--local", "daisu.gitlabMirrorRemote", gitlab);
  git("config", "--local", "core.hooksPath", ".githooks");
  console.log(
    `已启用本地镜像：推送 ${github} 时镜像 main/developer 到 ${gitlab}，不镜像标签或删除分支；镜像失败不阻断 GitHub。`,
  );
}
