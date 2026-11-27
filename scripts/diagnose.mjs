// Run: node scripts/diagnose.mjs   (prints one screen of facts to paste back)
import http from "node:http";
import fs from "node:fs";
import { spawn } from "node:child_process";
import os from "node:os";

const line = (k, v) => console.log(k.padEnd(22), v);
line("node", process.version); line("platform", `${os.platform()} ${os.release()} ${os.arch()}`);
line("cwd", process.cwd()); line("mem free/total MB", `${Math.round(os.freemem() / 1e6)}/${Math.round(os.totalmem() / 1e6)}`);
for (const k of ["NODE_OPTIONS", "NODE_ENV", "PORT", "HOSTNAME", "HOST", "NEXT_TELEMETRY_DISABLED"]) line("env " + k, process.env[k] ?? "(unset)");
try { line(".env keys", fs.readFileSync(".env", "utf8").split("\n").filter((l) => /^[A-Za-z_]+=/.test(l)).map((l) => l.split("=")[0] + (l.split("=")[1] ? "=<set>" : "=<empty>")).join(" ")); } catch { line(".env", "(none)"); }
try { line("inotify watches", fs.readFileSync("/proc/sys/fs/inotify/max_user_watches", "utf8").trim()); } catch {}
try { line("filesystem", fs.readFileSync("/proc/mounts", "utf8").split("\n").filter((l) => process.cwd().startsWith(l.split(" ")[1] ?? "\0") && l.split(" ")[1] !== "/").map((l) => l.split(" ").slice(1, 3).join(" ")).join(" | ") || "(root fs)"); } catch {}

// 1) can a plain Node server stay alive here?
await new Promise((res) => {
  const s = http.createServer((_, r) => r.end("ok")).listen(3199, () => {
    setTimeout(() => { fetch("http://localhost:3199").then((r) => r.text()).then((t) => line("plain http server", "alive, replied " + t)).catch((e) => line("plain http server", "FAILED " + e.message)).finally(() => { s.close(); res(); }); }, 1500);
  });
  s.on("error", (e) => { line("plain http server", "ERROR " + e.message); res(); });
});

// 2) next dev with exit tracing
const c = spawn(process.execPath, ["--trace-exit", "node_modules/next/dist/bin/next", "dev", "-p", "3198"], { stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
let out = ""; c.stdout.on("data", (d) => (out += d)); c.stderr.on("data", (d) => (out += d));
const started = Date.now();
const done = new Promise((r) => c.on("exit", (code, sig) => r({ code, sig })));
const res = await Promise.race([done, new Promise((r) => setTimeout(() => r(null), 12000))]);
if (res) line("next dev", `EXITED after ${Date.now() - started} ms, code=${res.code} signal=${res.sig}`);
else { line("next dev", "still running after 12 s (good)"); try { const r = await fetch("http://localhost:3198/login"); line("GET /login", r.status); } catch (e) { line("GET /login", "failed " + e.message); } c.kill(); }
console.log("--- last lines of next dev output ---\n" + out.split("\n").slice(-25).join("\n"));
