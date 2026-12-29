const fs = require("node:fs");

function reverseLines(buf) {
  if (buf.length === 0) return buf;
  const starts = [0];
  let pos = 0;
  let idx;
  while ((idx = buf.indexOf(0x0a, pos)) !== -1) {
    if (idx + 1 < buf.length) starts.push(idx + 1);
    pos = idx + 1;
  }
  const endsWithLf = buf[buf.length - 1] === 0x0a;
  const out = Buffer.allocUnsafe(buf.length + (endsWithLf ? 0 : 1));
  let offset = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const end =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithLf
          ? buf.length - 1
          : buf.length;
    buf.copy(out, offset, start, end);
    offset += end - start;
    out[offset++] = 0x0a;
  }
  return out;
}

const arg = process.argv[2];
if (arg) {
  process.stdout.write(reverseLines(fs.readFileSync(arg)));
} else {
  const name = fs.readdirSync("/input").find((n) => n.endsWith(".in"));
  const id = name.slice(0, -3);
  const result = reverseLines(fs.readFileSync("/input/" + name));
  fs.writeFileSync("/output/" + id + ".out", result);
}
