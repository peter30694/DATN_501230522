/*
  Analyze access logs to extract:
  - Latency over time (avg per 5-minute bucket)
  - Error rate over time (per 5-minute bucket)
  - Throughput (requests/min)
  - Route table with SLO warnings

  Usage: node scripts/analyze-logs.js [logs/access-YYYY-MM-DD.log]
  If no file provided, uses the latest access-*.log.
*/

const fs = require('fs');
const path = require('path');

function findLatestAccessLog() {
  const logsDir = path.join(process.cwd(), 'logs');
  const files = fs.readdirSync(logsDir)
    .filter(f => /^access-\d{4}-\d{2}-\d{2}\.log$/.test(f))
    .sort();
  if (files.length === 0) throw new Error('No access logs found');
  return path.join(logsDir, files[files.length - 1]);
}

function parseLine(line) {
  // Example: [11:38:05 24/09/2025] [ACCESS] GET /admin/dashboard - 200 - 747ms | Meta: {..."responseTime":"747ms"...}
  const m = line.match(/\] \[ACCESS\]\s+(GET|POST|PUT|DELETE|PATCH|HEAD|OPTIONS)\s+([^\s]+)\s+-\s+(\d{3})\s+-\s+(\d+)ms/);
  if (!m) return null;
  const timeMatch = line.match(/^\[(\d{2}):(\d{2}):(\d{2})\s+(\d{2})\/(\d{2})\/(\d{4})\]/);
  const ts = timeMatch ? new Date(`${timeMatch[6]}-${timeMatch[5]}-${timeMatch[4]}T${timeMatch[1]}:${timeMatch[2]}:${timeMatch[3]}Z`) : new Date();
  return {
    method: m[1],
    url: m[2],
    status: Number(m[3]),
    ms: Number(m[4]),
    ts,
  };
}

function bucketKey(date, bucketMinutes = 5) {
  const d = new Date(date);
  d.setUTCSeconds(0, 0);
  const m = d.getUTCMinutes();
  d.setUTCMinutes(m - (m % bucketMinutes));
  return d.toISOString().slice(0,16); // YYYY-MM-DDTHH:MM
}

function analyze(filePath, writeMarkdown = false) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);

  const buckets = new Map();
  const routes = new Map(); // route -> { latencies: number[], err: number, count: number, statuses: {} }

  for (const line of lines) {
    if (!line.includes('[ACCESS]')) continue;
    const evt = parseLine(line);
    if (!evt) continue;

    // buckets
    const key = bucketKey(evt.ts, 5);
    if (!buckets.has(key)) buckets.set(key, { count: 0, totalMs: 0, err: 0 });
    const b = buckets.get(key);
    b.count += 1;
    b.totalMs += evt.ms;
    if (evt.status >= 400) b.err += 1;

    // routes (normalize URL by stripping ids)
    const url = evt.url.replace(/\/[a-f0-9]{24}(?=[^a-f0-9]|$)/g, '/:id');
    const routeKey = `${evt.method} ${url}`;
    if (!routes.has(routeKey)) routes.set(routeKey, { count: 0, totalMs: 0, err: 0, statuses: {}, latencies: [] });
    const r = routes.get(routeKey);
    r.count += 1;
    r.totalMs += evt.ms;
    if (evt.status >= 400) r.err += 1;
    r.statuses[evt.status] = (r.statuses[evt.status] || 0) + 1;
    r.latencies.push(evt.ms);
  }

  // Output
  const md = [];
  const title = `Metrics report for ${path.basename(filePath)}`;
  if (!writeMarkdown) console.log(`Analyzed log: ${path.basename(filePath)}`);
  if (writeMarkdown) {
    md.push(`# ${title}`);
    md.push('');
  }

  // Time series
  if (!writeMarkdown) {
    console.log('\nTime series (5-min buckets):');
    console.log('time,throughput_rpm,avg_latency_ms,error_rate');
  } else {
    md.push('## Time series (5-min buckets)');
    md.push('');
    md.push('| time | throughput_rpm | avg_latency_ms | error_rate |');
    md.push('|---|---:|---:|---:|');
  }
  const keys = Array.from(buckets.keys()).sort();
  for (const k of keys) {
    const { count, totalMs, err } = buckets.get(k);
    const rpm = (count / 5).toFixed(2);
    const avg = count ? (totalMs / count).toFixed(0) : 0;
    const er = count ? (err / count * 100).toFixed(2) + '%' : '0%';
    if (!writeMarkdown) {
      console.log(`${k},${rpm},${avg},${er}`);
    } else {
      md.push(`| ${k} | ${rpm} | ${avg} | ${er} |`);
    }
  }

  // Route table with SLO warnings
  const SLO_MAX_AVG_MS = 500; // example SLO
  const SLO_MAX_ERROR_RATE = 1.0; // percent
  if (!writeMarkdown) {
    console.log('\nRoutes (avg latency, error rate, count, warnings):');
    console.log('route,avg_latency_ms,p50,p90,p95,p99,5xx_rate,count,warnings');
  } else {
    md.push('');
    md.push('## Routes (avg latency, error rate, count, warnings)');
    md.push('');
    md.push(`SLO: avg_latency <= ${SLO_MAX_AVG_MS}ms, error_rate <= ${SLO_MAX_ERROR_RATE}%`);
    md.push('');
    md.push('| route | avg_latency_ms | p50 | p90 | p95 | p99 | 5xx_rate | count | warnings |');
    md.push('|---|---:|---:|---:|---|');
  }
  const sortedRoutes = Array.from(routes.entries()).sort((a,b) => b[1].count - a[1].count);
  for (const [route, data] of sortedRoutes) {
    const avg = data.count ? (data.totalMs / data.count) : 0;
    const er = data.count ? (data.err / data.count * 100) : 0;
    const lat = data.latencies.sort((a,b) => a-b);
    const q = p => (lat.length ? lat[Math.min(lat.length-1, Math.floor((p/100)*lat.length))] : 0);
    const p50 = q(50), p90 = q(90), p95 = q(95), p99 = q(99);
    const err5xx = (data.statuses[500]||0) + (data.statuses[501]||0) + (data.statuses[502]||0) + (data.statuses[503]||0) + (data.statuses[504]||0);
    const err5xxRate = data.count ? (err5xx/data.count*100) : 0;
    const warnings = [];
    if (avg > SLO_MAX_AVG_MS) warnings.push(`latency>${SLO_MAX_AVG_MS}ms`);
    if (er > SLO_MAX_ERROR_RATE) warnings.push(`error>${SLO_MAX_ERROR_RATE}%`);
    if (data.statuses[500] || data.statuses[400]) warnings.push('4xx/5xx present');
    if (!writeMarkdown) {
      console.log(`${route},${avg.toFixed(0)},${p50},${p90},${p95},${p99},${err5xxRate.toFixed(2)}%,${data.count},${warnings.join('|')}`);
    } else {
      const warn = warnings.length ? warnings.map(w => (w.includes('latency') ? '⚠️ ' + w : w)).join('<br>') : '';
      md.push(`| ${route} | ${avg.toFixed(0)} | ${p50} | ${p90} | ${p95} | ${p99} | ${err5xxRate.toFixed(2)}% | ${data.count} | ${warn} |`);
    }
  }

  if (writeMarkdown) {
    const outDir = path.join(process.cwd(), 'reports');
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
    const base = path.basename(filePath).replace(/\.log$/, '');
    const outFile = path.join(outDir, `${base}.md`);
    fs.writeFileSync(outFile, md.join('\n'));
    console.log(`Markdown written: ${path.relative(process.cwd(), outFile)}`);
  }
}

const file = process.argv[2] ? path.resolve(process.argv[2]) : findLatestAccessLog();
const writeMd = process.argv.includes('--md');
analyze(file, writeMd);


