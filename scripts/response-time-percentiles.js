const fs = require('fs');
const path = require('path');

/**
 * Script thống kê phân vị thời gian đáp ứng theo route
 * Phân tích các file log access để tính toán P50, P90, P95, P99
 */

class ResponseTimeAnalyzer {
    constructor() {
        this.routeStats = new Map();
        this.logsDir = path.join(__dirname, '..', 'logs');
    }

    /**
     * Trích xuất thông tin từ dòng log
     * Format: [timestamp] [ACCESS] METHOD URL - STATUS - RESPONSETIME | Meta: {...}
     */
    parseLogLine(line) {
        try {
            // Regex để parse log line
            const logRegex = /\[ACCESS\]\s+(\w+)\s+([^\s]+)\s+-\s+(\d+)\s+-\s+(\d+)ms/;
            const match = line.match(logRegex);
            
            if (!match) return null;

            const [, method, url, statusCode, responseTime] = match;
            
            // Chuẩn hóa URL (loại bỏ query parameters và ID động)
            const normalizedUrl = this.normalizeUrl(url);
            
            return {
                method,
                url: normalizedUrl,
                originalUrl: url,
                statusCode: parseInt(statusCode),
                responseTime: parseInt(responseTime)
            };
        } catch (error) {
            console.warn(`Lỗi parse dòng log: ${line}`, error.message);
            return null;
        }
    }

    /**
     * Chuẩn hóa URL để nhóm các route tương tự
     */
    normalizeUrl(url) {
        // Loại bỏ query parameters
        let normalized = url.split('?')[0];
        
        // Thay thế các ID động bằng placeholder
        normalized = normalized.replace(/\/\d+([a-f0-9]{24})/g, '/:id'); // MongoDB ObjectId
        normalized = normalized.replace(/\/\d+/g, '/:id'); // Numeric ID
        normalized = normalized.replace(/\/[a-f0-9]{24}/g, '/:id'); // ObjectId không có số đầu
        
        return normalized;
    }

    /**
     * Tính toán các phân vị từ mảng số
     */
    calculatePercentiles(numbers) {
        if (numbers.length === 0) return null;
        
        const sorted = [...numbers].sort((a, b) => a - b);
        const len = sorted.length;
        
        return {
            count: len,
            min: sorted[0],
            max: sorted[len - 1],
            avg: numbers.reduce((sum, num) => sum + num, 0) / len,
            p50: this.getPercentile(sorted, 50),
            p90: this.getPercentile(sorted, 90),
            p95: this.getPercentile(sorted, 95),
            p99: this.getPercentile(sorted, 99)
        };
    }

    /**
     * Tính phân vị từ mảng đã sắp xếp
     */
    getPercentile(sortedArray, percentile) {
        const index = (percentile / 100) * (sortedArray.length - 1);
        const lower = Math.floor(index);
        const upper = Math.ceil(index);
        const weight = index % 1;
        
        if (upper >= sortedArray.length) return sortedArray[sortedArray.length - 1];
        if (lower === upper) return sortedArray[lower];
        
        return sortedArray[lower] * (1 - weight) + sortedArray[upper] * weight;
    }

    /**
     * Đọc và phân tích một file log
     */
    analyzeLogFile(filePath) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const lines = content.split('\n').filter(line => line.trim());
            
            let processedLines = 0;
            let validLines = 0;
            
            for (const line of lines) {
                processedLines++;
                const logData = this.parseLogLine(line);
                
                if (logData) {
                    validLines++;
                    const routeKey = `${logData.method} ${logData.url}`;
                    
                    if (!this.routeStats.has(routeKey)) {
                        this.routeStats.set(routeKey, {
                            method: logData.method,
                            url: logData.url,
                            responseTimes: [],
                            statusCodes: new Map(),
                            examples: new Set()
                        });
                    }
                    
                    const routeData = this.routeStats.get(routeKey);
                    routeData.responseTimes.push(logData.responseTime);
                    
                    // Đếm status codes
                    const statusCount = routeData.statusCodes.get(logData.statusCode) || 0;
                    routeData.statusCodes.set(logData.statusCode, statusCount + 1);
                    
                    // Lưu một vài ví dụ URL thực tế
                    if (routeData.examples.size < 3) {
                        routeData.examples.add(logData.originalUrl);
                    }
                }
            }
            
            console.log(`✓ Đã xử lý file: ${path.basename(filePath)} - ${validLines}/${processedLines} dòng hợp lệ`);
            return { processedLines, validLines };
        } catch (error) {
            console.error(`Lỗi đọc file ${filePath}:`, error.message);
            return { processedLines: 0, validLines: 0 };
        }
    }

    /**
     * Phân tích tất cả file log access
     */
    analyzeAllLogs() {
        console.log('🔍 Bắt đầu phân tích log files...\n');
        
        const files = fs.readdirSync(this.logsDir)
            .filter(file => file.startsWith('access-') && file.endsWith('.log'))
            .sort();
        
        let totalProcessed = 0;
        let totalValid = 0;
        
        for (const file of files) {
            const filePath = path.join(this.logsDir, file);
            const result = this.analyzeLogFile(filePath);
            totalProcessed += result.processedLines;
            totalValid += result.validLines;
        }
        
        console.log(`\n📊 Tổng kết: ${totalValid}/${totalProcessed} dòng log hợp lệ từ ${files.length} files\n`);
        
        return { totalProcessed, totalValid, filesAnalyzed: files.length };
    }

    /**
     * Tính toán thống kê cho tất cả routes
     */
    calculateStats() {
        console.log('📈 Tính toán thống kê phân vị...\n');
        
        const results = [];
        
        for (const [routeKey, routeData] of this.routeStats) {
            const percentiles = this.calculatePercentiles(routeData.responseTimes);
            
            if (percentiles) {
                results.push({
                    route: routeKey,
                    method: routeData.method,
                    url: routeData.url,
                    ...percentiles,
                    statusCodes: Object.fromEntries(routeData.statusCodes),
                    examples: Array.from(routeData.examples)
                });
            }
        }
        
        // Sắp xếp theo số lượng request giảm dần
        results.sort((a, b) => b.count - a.count);
        
        return results;
    }

    /**
     * Tạo báo cáo chi tiết
     */
    generateReport(results) {
        const report = [];
        
        report.push('# 📊 BÁO CÁO THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG THEO ROUTE\n');
        report.push(`**Thời gian tạo báo cáo:** ${new Date().toLocaleString('vi-VN')}\n`);
        report.push(`**Tổng số routes:** ${results.length}\n`);
        
        // Thống kê tổng quan
        const totalRequests = results.reduce((sum, r) => sum + r.count, 0);
        const avgResponseTime = results.reduce((sum, r) => sum + (r.avg * r.count), 0) / totalRequests;
        
        report.push('## 📈 Tổng quan\n');
        report.push(`- **Tổng số requests:** ${totalRequests.toLocaleString()}`);
        report.push(`- **Thời gian đáp ứng trung bình:** ${avgResponseTime.toFixed(2)}ms\n`);
        
        // Top 10 routes có nhiều request nhất
        report.push('## 🔥 Top 10 Routes có nhiều request nhất\n');
        report.push('| Route | Method | Requests | Avg (ms) | P50 (ms) | P90 (ms) | P95 (ms) | P99 (ms) |');
        report.push('|-------|--------|----------|----------|----------|----------|----------|----------|');
        
        results.slice(0, 10).forEach(route => {
            report.push(`| ${route.url} | ${route.method} | ${route.count.toLocaleString()} | ${route.avg.toFixed(1)} | ${route.p50.toFixed(1)} | ${route.p90.toFixed(1)} | ${route.p95.toFixed(1)} | ${route.p99.toFixed(1)} |`);
        });
        
        // Top 10 routes chậm nhất (P95)
        report.push('\n## ⚠️ Top 10 Routes chậm nhất (P95)\n');
        report.push('| Route | Method | Requests | P95 (ms) | P99 (ms) | Max (ms) |');
        report.push('|-------|--------|----------|----------|----------|----------|');
        
        const slowestRoutes = [...results]
            .filter(r => r.count >= 5) // Chỉ xét routes có ít nhất 5 requests
            .sort((a, b) => b.p95 - a.p95)
            .slice(0, 10);
            
        slowestRoutes.forEach(route => {
            report.push(`| ${route.url} | ${route.method} | ${route.count.toLocaleString()} | ${route.p95.toFixed(1)} | ${route.p99.toFixed(1)} | ${route.max} |`);
        });
        
        // Chi tiết từng route
        report.push('\n## 📋 Chi tiết từng Route\n');
        
        results.forEach((route, index) => {
            report.push(`### ${index + 1}. ${route.route}\n`);
            report.push(`**URL mẫu:** ${route.examples.join(', ')}\n`);
            report.push(`**Số lượng requests:** ${route.count.toLocaleString()}\n`);
            report.push(`**Thời gian đáp ứng:**\n`);
            report.push(`- Trung bình: ${route.avg.toFixed(2)}ms\n`);
            report.push(`- P50 (median): ${route.p50.toFixed(2)}ms\n`);
            report.push(`- P90: ${route.p90.toFixed(2)}ms\n`);
            report.push(`- P95: ${route.p95.toFixed(2)}ms\n`);
            report.push(`- P99: ${route.p99.toFixed(2)}ms\n`);
            report.push(`- Min: ${route.min}ms\n`);
            report.push(`- Max: ${route.max}ms\n`);
            
            // Status codes
            const statusCodes = Object.entries(route.statusCodes)
                .sort(([,a], [,b]) => b - a)
                .map(([code, count]) => `${code} (${count})`)
                .join(', ');
            report.push(`**Status codes:** ${statusCodes}\n`);
            
            report.push('---\n');
        });
        
        return report.join('\n');
    }

    /**
     * Lưu báo cáo ra file
     */
    saveReport(report, filename = null) {
        if (!filename) {
            const timestamp = new Date().toISOString().split('T')[0];
            filename = `response-time-percentiles-${timestamp}.md`;
        }
        
        const reportsDir = path.join(__dirname, '..', 'reports');
        if (!fs.existsSync(reportsDir)) {
            fs.mkdirSync(reportsDir, { recursive: true });
        }
        
        const filePath = path.join(reportsDir, filename);
        fs.writeFileSync(filePath, report, 'utf8');
        
        console.log(`📄 Báo cáo đã được lưu: ${filePath}`);
        return filePath;
    }

    /**
     * Chạy phân tích hoàn chỉnh
     */
    async run() {
        try {
            console.log('🚀 Bắt đầu phân tích thống kê phân vị thời gian đáp ứng...\n');
            
            // Phân tích logs
            const logStats = this.analyzeAllLogs();
            
            if (logStats.totalValid === 0) {
                console.log('❌ Không tìm thấy dữ liệu log hợp lệ!');
                return;
            }
            
            // Tính toán thống kê
            const results = this.calculateStats();
            
            if (results.length === 0) {
                console.log('❌ Không có dữ liệu để tính toán thống kê!');
                return;
            }
            
            // Tạo báo cáo
            const report = this.generateReport(results);
            
            // Lưu báo cáo
            const reportPath = this.saveReport(report);
            
            // In tóm tắt ra console
            console.log('\n' + '='.repeat(80));
            console.log('📊 TÓM TẮT KẾT QUẢ PHÂN TÍCH');
            console.log('='.repeat(80));
            console.log(`📁 Files đã phân tích: ${logStats.filesAnalyzed}`);
            console.log(`📝 Tổng dòng log: ${logStats.totalProcessed.toLocaleString()}`);
            console.log(`✅ Dòng hợp lệ: ${logStats.totalValid.toLocaleString()}`);
            console.log(`🛣️  Routes được phân tích: ${results.length}`);
            console.log(`📄 Báo cáo chi tiết: ${reportPath}`);
            
            // Top 5 routes
            console.log('\n🔥 Top 5 Routes có nhiều request nhất:');
            results.slice(0, 5).forEach((route, index) => {
                console.log(`${index + 1}. ${route.route} - ${route.count} requests (P95: ${route.p95.toFixed(1)}ms)`);
            });
            
            console.log('\n✅ Hoàn thành phân tích!');
            
        } catch (error) {
            console.error('❌ Lỗi trong quá trình phân tích:', error);
        }
    }
}

// Chạy script nếu được gọi trực tiếp
if (require.main === module) {
    const analyzer = new ResponseTimeAnalyzer();
    analyzer.run();
}

module.exports = ResponseTimeAnalyzer;
