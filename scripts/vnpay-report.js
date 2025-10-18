/*
 Generate VNPAY flow evidence (return → IPN) for a given TxnRef (orderId or requestId substring)
 Usage:
   node scripts/vnpay-report.js <txnRefOrRequestId>
 Output:
   reports/vnpay-<id>.md
*/

const fs = require('fs');
const path = require('path');

function listLogs(dir) {
  return fs.readdirSync(dir)
    .filter(f => /(access|app|debug)-\d{4}-\d{2}-\d{2}\.log$/.test(f))
    .sort();
}

function scanFile(filePath, needle) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const hits = [];
  for (const line of lines) {
    if (!line) continue;
    if (!/vnpay/i.test(line)) continue;
    if (needle && !line.includes(needle)) continue;
    const m = line.match(/^\[(\d{2}:\d{2}:\d{2})\s+(\d{2}\/\d{2}\/\d{4})\]\s+\[(ACCESS|INFO|DEBUG)\]\s+(GET|POST)\s+([^\s]+)\s+-\s+(\d{3})\s+-\s+(\d+)ms/);
    if (m) {
      hits.push({ time: m[1], date: m[2], level: m[3], method: m[4], url: m[5], status: m[6], ms: m[7], raw: line });
    } else {
      // Fallback best-effort
      hits.push({ time: '', date: '', level: '', method: '', url: '', status: '', ms: '', raw: line });
    }
  }
  return hits;
}

function generateMd(id, events) {
  const md = [];
  md.push(`# VNPAY Payment Flow Evidence (return → IPN)`);
  md.push('');
  const date = events[0]?.date || '';
  md.push(`- Date: ${date}`);
  md.push(`- TxnRef/requestId: ${id}`);
  md.push('');
  const returns = events.filter(e => /\/vnpay\/return/i.test(e.raw));
  const ipns = events.filter(e => /\/vnpay\/(ipn|callback)/i.test(e.raw));

  md.push('## Return callbacks');
  md.push('');
  if (returns.length) {
    md.push('| time | status | latency | url (truncated) |');
    md.push('|---|---:|---:|---|');
    for (const e of returns) {
      const shortUrl = e.raw.split(' ')[3]?.slice(0, 160) || '';
      md.push(`| ${e.time} | ${e.status} | ${e.ms}ms | \`${shortUrl}...\` |`);
    }
  } else {
    md.push('- No return events found.');
  }

  md.push('');
  md.push('## IPN callbacks');
  md.push('');
  if (ipns.length) {
    md.push('| time | status | latency | url (truncated) |');
    md.push('|---|---:|---:|---|');
    for (const e of ipns) {
      const shortUrl = e.raw.split(' ')[3]?.slice(0, 160) || '';
      md.push(`| ${e.time} | ${e.status} | ${e.ms}ms | \`${shortUrl}...\` |`);
    }
  } else {
    md.push('- No IPN events found for this id in current logs.');
  }

  md.push('');
  md.push('---');
  md.push('Generated automatically from access/app/debug logs.');
  return md.join('\n');
}

function main() {
  const id = process.argv[2];
  if (!id) {
    console.error('Usage: node scripts/vnpay-report.js <txnRefOrRequestId>');
    process.exit(1);
  }
  const logsDir = path.join(process.cwd(), 'logs');
  const files = listLogs(logsDir);
  const events = [];
  for (const f of files) {
    const p = path.join(logsDir, f);
    events.push(...scanFile(p, id));
  }
  const outDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  const out = path.join(outDir, `vnpay-${id}.md`);
  fs.writeFileSync(out, generateMd(id, events));
  console.log(`Markdown written: ${path.relative(process.cwd(), out)} (${events.length} events)`);
}

main();


