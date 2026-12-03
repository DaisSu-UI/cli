import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import test from "node:test";
import assert from "node:assert/strict";
import { mirrorRefspecs, mirrorLocalPush } from "../scripts/gitlab-mirror.mjs";
const sha = "a".repeat(40),
  old = "b".repeat(40);
const input = `HEAD ${sha} refs/heads/main ${old}\nHEAD ${sha} refs/heads/developer ${old}\nrefs/tags/v1.0.0 ${sha} refs/tags/v1.0.0 ${"0".repeat(40)}\n`;
const readConfig = (name) =>
  ({ "daisu.githubRemote": "github", "daisu.gitlabMirrorRemote": "gitlab" })[
    name
  ] || "";
test("maps HEAD destinations and never mirrors tags, feature branches or deletions", () => {
  assert.deepEqual(
    mirrorRefspecs(
      input +
        `main ${"0".repeat(40)} refs/heads/main ${old}\nfeature ${sha} refs/heads/feature ${old}\n`,
    ),
    [`${sha}:refs/heads/main`, `${sha}:refs/heads/developer`],
  );
});
test("a GitLab push does not recurse into mirroring", () => {
  assert.equal(
    mirrorLocalPush("gitlab", input, {
      readConfig,
      push: () => assert.fail("recursive push"),
    }).status,
    "skipped",
  );
});
test("mirroring uses normal branch refspecs and no force option", () => {
  let captured;
  const result = mirrorLocalPush("github", input, {
    readConfig,
    push: (target, refs) => {
      captured = [target, refs];
    },
  });
  assert.equal(result.status, "mirrored");
  assert.deepEqual(captured, [
    "gitlab",
    [`${sha}:refs/heads/main`, `${sha}:refs/heads/developer`],
  ]);
});
test("a timeout is reported without throwing or vetoing GitHub", () => {
  const reports = [];
  assert.equal(
    mirrorLocalPush("github", input, {
      readConfig,
      push: () => {
        throw Error("timeout");
      },
      report: (value) => reports.push(value),
    }).status,
    "failed",
  );
  assert.match(reports[0], /GitHub.*继续/);
});
test("missing mirror configuration cannot accidentally push back to GitHub", () => {
  assert.equal(
    mirrorLocalPush("github", input, {
      readConfig: (name) => (name === "daisu.githubRemote" ? "github" : ""),
      push: () => assert.fail("wrong target"),
      report: () => {},
    }).status,
    "unconfigured",
  );
});

test("local pre-push mirrors branches and lets GitHub succeed when GitLab fails", () => {
  const directory = mkdtempSync(join(tmpdir(), "daisu-gitlab-mirror-"));
  const repository = join(directory, "source");
  const github = join(directory, "github.git");
  const gitlab = join(directory, "gitlab.git");
  const env = {
    ...process.env,
    CI: "",
    GIT_CONFIG_GLOBAL: "/dev/null",
    GIT_CONFIG_NOSYSTEM: "1",
    DAISU_SKIP_GITLAB_MIRROR: "",
  };
  const run = (command, args, cwd = directory) => {
    const result = spawnSync(command, args, {
      cwd,
      env,
      encoding: "utf8",
      timeout: 15000,
    });
    assert.equal(
      result.status,
      0,
      `${command} ${args.join(" ")}: ${result.error || ""}\n${result.stdout}\n${result.stderr}`,
    );
    return result;
  };
  const git = (...args) => run("git", args, repository);
  try {
    run("git", ["init", "--bare", github]);
    run("git", ["init", "--bare", gitlab]);
    run("git", ["init", "-b", "main", repository]);
    mkdirSync(join(repository, "scripts"));
    mkdirSync(join(repository, ".githooks"));
    for (const file of ["gitlab-mirror.mjs", "setup-local-gitlab-mirror.mjs"]) {
      copyFileSync(
        new URL("../scripts/" + file, import.meta.url),
        join(repository, "scripts", file),
      );
    }
    copyFileSync(
      new URL("../.githooks/pre-push", import.meta.url),
      join(repository, ".githooks/pre-push"),
    );
    git("config", "user.name", "Mirror test");
    git("config", "user.email", "mirror@example.invalid");
    git("remote", "add", "github", github);
    git("remote", "add", "gitlab", gitlab);
    run(
      process.execPath,
      [
        "scripts/setup-local-gitlab-mirror.mjs",
        "--github",
        "github",
        "--gitlab",
        "gitlab",
      ],
      repository,
    );
    git("add", ".");
    git("commit", "--no-gpg-sign", "-m", "bootstrap");
    git("tag", "--no-sign", "-a", "v-test", "-m", "test release");
    git("config", "push.followTags", "true");
    git(
      "push",
      "github",
      "HEAD:refs/heads/main",
      "HEAD:refs/heads/developer",
      "refs/tags/v-test",
    );
    const first = git("rev-parse", "HEAD").stdout.trim();
    assert.equal(
      run("git", [
        "--git-dir",
        gitlab,
        "rev-parse",
        "refs/heads/main",
      ]).stdout.trim(),
      first,
    );
    assert.equal(
      run("git", [
        "--git-dir",
        gitlab,
        "rev-parse",
        "refs/heads/developer",
      ]).stdout.trim(),
      first,
    );
    assert.equal(
      run("git", ["--git-dir", gitlab, "tag", "--list"]).stdout.trim(),
      "",
    );
    // A real nested push failure must leave the primary GitHub push working.
    git("remote", "set-url", "gitlab", join(directory, "unavailable.git"));
    writeFileSync(join(repository, "change.txt"), "next revision");
    git("add", ".");
    git("commit", "--no-gpg-sign", "-m", "next");
    const pushed = git("push", "github", "HEAD:refs/heads/main");
    assert.match(pushed.stdout + pushed.stderr, /GitHub.*继续/);
    const second = git("rev-parse", "HEAD").stdout.trim();
    assert.equal(
      run("git", [
        "--git-dir",
        github,
        "rev-parse",
        "refs/heads/main",
      ]).stdout.trim(),
      second,
    );
    assert.equal(
      run("git", [
        "--git-dir",
        gitlab,
        "rev-parse",
        "refs/heads/main",
      ]).stdout.trim(),
      first,
    );
    git("config", "core.hooksPath", "custom-hooks");
    const protectedSetup = spawnSync(
      process.execPath,
      [
        "scripts/setup-local-gitlab-mirror.mjs",
        "--github",
        "github",
        "--gitlab",
        "gitlab",
      ],
      { cwd: repository, env, encoding: "utf8" },
    );
    assert.notEqual(protectedSetup.status, 0);
    assert.match(protectedSetup.stderr, /未覆盖/);
    assert.equal(
      git("config", "--get", "core.hooksPath").stdout.trim(),
      "custom-hooks",
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
