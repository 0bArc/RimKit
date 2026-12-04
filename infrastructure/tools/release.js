#!/usr/bin/env node
// One command for a release of the kit mod in mod/.
//   node infrastructure/tools/release.js            write mod/Auth/allowlist.json from the built files, then verify
//   node infrastructure/tools/release.js --verify   only verify (exit 1 on any mismatch)
//   node infrastructure/tools/release.js --deploy <dir>   also copy mod/ into <dir> and verify the copy
// Build the host (dotnet build src/host/RimLuaHost.csproj -c Release) and the native core first.
// Harmony is hashed from the Harmony mod (1.6 and 1.7 folders) in the Steam library of RimWorldDir or any Steam library, or from --harmony <path> (may repeat).
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "../..");
const modDir = path.join(root, "mod");
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const value = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);

// Defs and strings written in Lua become XML before the files are hashed and copied.
const cli = path.join(root, "bin", "rimkit.exe");
if (fs.existsSync(cli)) require("child_process").execFileSync(cli, ["mod", "defs", path.join(root, "mod")], { stdio: "ignore" });

const sha = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
let problems = 0;
const fail = (msg) => {
  console.log("release: " + msg);
  problems++;
};

// The Harmony mod's 0Harmony.dll for every game version RimKit supports. --harmony <path> (may repeat) wins; otherwise the
// Harmony workshop item (2009463077) is looked up in the Steam library that holds RimWorldDir, then in every Steam library.
const harmonyWorkshopId = "2009463077";
function steamLibraries() {
  const libs = [];
  const rw = process.env.RimWorldDir;
  if (rw) libs.push(path.resolve(rw, "..", "..")); // <library>/steamapps/common/RimWorld -> <library>/steamapps
  const roots = [];
  if (process.env["ProgramFiles(x86)"]) roots.push(path.join(process.env["ProgramFiles(x86)"], "Steam"));
  if (process.env.ProgramFiles) roots.push(path.join(process.env.ProgramFiles, "Steam"));
  const home = require("os").homedir();
  roots.push(path.join(home, ".steam", "steam"), path.join(home, ".local", "share", "Steam"), path.join(home, "Library", "Application Support", "Steam"));
  for (const root of roots) {
    const vdf = path.join(root, "steamapps", "libraryfolders.vdf");
    if (!fs.existsSync(vdf)) continue;
    libs.push(path.join(root, "steamapps"));
    for (const m of fs.readFileSync(vdf, "utf8").matchAll(/"path"\s+"([^"]+)"/g)) libs.push(path.join(m[1].replace(/\\\\/g, "\\"), "steamapps"));
  }
  return [...new Set(libs)];
}
function findHarmony() {
  const given = args.filter((a, i) => args[i - 1] === "--harmony");
  if (given.length) return given;
  for (const lib of steamLibraries()) {
    const mod = path.join(lib, "workshop", "content", "294100", harmonyWorkshopId);
    const found = gameVersions.map((v) => path.join(mod, v, "Assemblies", "0Harmony.dll")).filter((p) => fs.existsSync(p));
    if (found.length) return found;
  }
  return [];
}

// The Helm control library, one file per platform. It is optional: a package without it simply has no Helm.
const helmFiles = { windows: "helm.dll", linux: "libhelm.so", macos: "libhelm.dylib" };

// The host is built once per game version (see mod/LoadFolders.xml); every copy must be in the allowlist.
const gameVersions = ["1.6", "1.7"];
const hostPathsIn = (dir) => gameVersions.map((v) => path.join(dir, v, "Assemblies", "RimLuaHost.dll"));
const hostPaths = hostPathsIn(modDir);
const nativePath = path.join(modDir, "Native", "rimlua_core.dll");
const allowPath = path.join(modDir, "Auth", "allowlist.json");
for (const p of [...hostPaths, nativePath]) if (!fs.existsSync(p)) fail("missing " + path.relative(root, p) + " (build first)");
if (problems) process.exit(1);

const hosts = hostPaths.map(sha);
const native = sha(nativePath);

if (!flag("--verify")) {
  const harmonyPaths = findHarmony();
  let harmony = [];
  if (harmonyPaths.length) harmony = [...new Set(harmonyPaths.map(sha))];
  else if (fs.existsSync(allowPath)) harmony = JSON.parse(fs.readFileSync(allowPath, "utf8")).harmony || [];
  if (!harmony.length) fail("no Harmony hash: pass --harmony <path to 0Harmony.dll>");
  // Helm (the control library) is hashed per platform. A platform whose file is not here keeps the hash it had, so building on
  // Windows does not forget the Linux entry. "helm" stays the last key: AuthGate reads the text after it.
  const previous = fs.existsSync(allowPath) ? JSON.parse(fs.readFileSync(allowPath, "utf8")) : {};
  const helm = Object.assign({}, previous.helm && !Array.isArray(previous.helm) ? previous.helm : {});
  for (const [platform, file] of Object.entries(helmFiles)) {
    const p = path.join(modDir, "Native", file);
    if (fs.existsSync(p)) helm[platform] = [sha(p)];
  }
  const doc = {
    version: 1,
    note: "Accepted SHA256 digests for a Stratware release. Rebuild/ship updates this file.",
    harmony,
    rimkit_host: hosts,
    rimkit_native: [native],
    helm,
  };
  if (!problems) {
    fs.mkdirSync(path.dirname(allowPath), { recursive: true });
    fs.writeFileSync(allowPath, JSON.stringify(doc, null, 2) + "\n");
    console.log("release: wrote " + path.relative(root, allowPath));
  }
}

function verifyTree(dir, label) {
  const hs = hostPathsIn(dir);
  const n = path.join(dir, "Native", "rimlua_core.dll");
  const a = path.join(dir, "Auth", "allowlist.json");
  if (![...hs, n, a].every((f) => fs.existsSync(f))) return fail(label + ": host, native or allowlist missing");
  const list = JSON.parse(fs.readFileSync(a, "utf8"));
  for (const h of hs) if (!(list.rimkit_host || []).includes(sha(h))) fail(label + ": " + path.relative(dir, h) + " hash is not in the allowlist");
  if (!(list.rimkit_native || []).includes(sha(n))) fail(label + ": native hash is not in the allowlist");
  if (!(list.harmony || []).length) fail(label + ": allowlist has no Harmony hash");
  for (const [platform, file] of Object.entries(helmFiles)) {
    const p = path.join(dir, "Native", file);
    if (fs.existsSync(p) && !((list.helm || {})[platform] || []).includes(sha(p))) fail(label + ": " + file + " hash is not in the allowlist");
  }
  const about = path.join(dir, "About", "About.xml");
  if (!fs.existsSync(about) || !/<packageId>stratware\.rimkit<\/packageId>/.test(fs.readFileSync(about, "utf8")))
    fail(label + ": About.xml packageId must be stratware.rimkit");
}

verifyTree(modDir, "mod/");

const target = value("--deploy");
if (target && !problems) {
  const skip = new Set(["README.md", "Tests"]);
  const copy = (from, to) => {
    fs.mkdirSync(to, { recursive: true });
    for (const e of fs.readdirSync(from, { withFileTypes: true })) {
      if (skip.has(e.name) || e.name.endsWith(".pdb")) continue;
      const f = path.join(from, e.name);
      const t = path.join(to, e.name);
      e.isDirectory() ? copy(f, t) : fs.copyFileSync(f, t);
    }
  };
  copy(modDir, target);
  console.log("release: copied mod/ to " + target);
  verifyTree(target, "deployed copy");
}

console.log(`release: hosts ${hosts.map((h) => h.slice(0, 8)).join(",")} native ${native.slice(0, 8)}, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
