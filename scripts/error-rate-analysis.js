const fs = require('fs');
const path = require('path');

/**
 * Script phân tích tỷ lệ lỗi theo nhóm mã trạng thái HTTP
 */

class ErrorRateAnalyzer {
    constructor() {
        this.logsDir = path.join(__dirname, '..', 'logs');
        this.statusGroups = {
            '2xx': { codes: [200, 201, 202, 204], name: 'Thành công', color: '🟢' },
            '3xx': { codes: [300, 301, 302, 303, 304, 307, 308], name: 'Chuyển hướng', color: '🔵' },
            '4xx': { codes: [400, 401, 403, 404, 405, 409, 422, 429], name: 'Lỗi Client', color: '🟡' },
            '5xx': { codes: [500, 501, 502, 503, 504], name: 'Lỗi Server', color: '🔴' }
        };
        this.routeStats = new Map();
    }

    /**
     * Trích xuất thông tin từ dòng log
     */
    parseLogLine(line) {
        try {
            const logRegex = /\[ACCESS\]\s+(\w+)\s+([^\s]+)\s+-\s+(\d+)\s+-\s+(\d+)ms/;
            const match = line.match(logRegex);
            
            if (!match) return null;

            const [, method, url, statusCode, responseTime] = match;
            const normalizedUrl = this.normalizeUrl(url);
            
            return {
                method,
                url: normalizedUrl,
                originalUrl: url,
                statusCode: parseInt(statusCode),
                responseTime: parseInt(responseTime)
            };
        } catch (error) {
            return null;
        }
    }

    /**
     * Chuẩn hóa URL
     */
    normalizeUrl(url) {
        let normalized = url.split('?')[0];
        normalized = normalized.replace(/\/\d+([a-f0-9]{24})/g, '/:id');
        normalized = normalized.replace(/\/\d+/g, '/:id');
        normalized = normalized.replace(/\/[a-f0-9]{24}/g, '/:id');
        return normalized;
    }

    /**
     * Xác định nhóm mã trạng thái
     */
    getStatusGroup(statusCode) {
        for (const [group, info] of Object.entries(this.statusGroups)) {
            if (info.codes.includes(statusCode)) {
                return group;
            }
        }
        return 'unknown';
    }

    /**
     * Phân tích một file log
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
                    const statusGroup = this.getStatusGroup(logData.statusCode);
                    
                    if (!this.routeStats.has(routeKey)) {
                        this.routeStats.set(routeKey, {
                            method: logData.method,
                            url: logData.url,
                            totalRequests: 0,
                            statusCounts: new Map(),
                            statusGroups: new Map(),
                            examples: new Set()
                        });
                    }
                    
                    const routeData = this.routeStats.get(routeKey);
                    routeData.totalRequests++;
                    
                    // Đếm theo mã trạng thái cụ thể
                    const statusCount = routeData.statusCounts.get(logData.statusCode) || 0;
                    routeData.statusCounts.set(logData.statusCode, statusCount + 1);
                    
                    // Đếm theo nhóm mã trạng thái
                    const groupCount = routeData.statusGroups.get(statusGroup) || 0;
                    routeData.statusGroups.set(statusGroup, groupCount + 1);
                    
                    // Lưu ví dụ URL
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
     * Phân tích tất cả file log
     */
    analyzeAllLogs() {
        console.log('🔍 Bắt đầu phân tích tỷ lệ lỗi...\n');
        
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
     * Tính toán thống kê tỷ lệ lỗi
     */
    calculateErrorRates() {
        const results = [];
        let totalRequests = 0;
        let totalErrors = 0;
        let totalClientErrors = 0;
        let totalServerErrors = 0;
        
        for (const [routeKey, routeData] of this.routeStats) {
            const routeResult = {
                route: routeKey,
                method: routeData.method,
                url: routeData.url,
                totalRequests: routeData.totalRequests,
                statusGroups: {},
                errorRate: 0,
                clientErrorRate: 0,
                serverErrorRate: 0,
                examples: Array.from(routeData.examples)
            };
            
            // Tính tỷ lệ cho từng nhóm
            for (const [group, count] of routeData.statusGroups) {
                const percentage = (count / routeData.totalRequests) * 100;
                routeResult.statusGroups[group] = {
                    count,
                    percentage: parseFloat(percentage.toFixed(2))
                };
            }
            
            // Tính tỷ lệ lỗi
            const clientErrors = routeResult.statusGroups['4xx']?.count || 0;
            const serverErrors = routeResult.statusGroups['5xx']?.count || 0;
            const totalErrors = clientErrors + serverErrors;
            
            routeResult.errorRate = parseFloat(((totalErrors / routeData.totalRequests) * 100).toFixed(2));
            routeResult.clientErrorRate = parseFloat(((clientErrors / routeData.totalRequests) * 100).toFixed(2));
            routeResult.serverErrorRate = parseFloat(((serverErrors / routeData.totalRequests) * 100).toFixed(2));
            
            results.push(routeResult);
            totalRequests += routeData.totalRequests;
            totalErrors += totalErrors;
            totalClientErrors += clientErrors;
            totalServerErrors += serverErrors;
        }
        
        // Sắp xếp theo tỷ lệ lỗi giảm dần
        results.sort((a, b) => b.errorRate - a.errorRate);
        
        return {
            routes: results,
            summary: {
                totalRequests,
                totalErrors,
                totalClientErrors,
                totalServerErrors,
                overallErrorRate: parseFloat(((totalErrors / totalRequests) * 100).toFixed(2)),
                clientErrorRate: parseFloat(((totalClientErrors / totalRequests) * 100).toFixed(2)),
                serverErrorRate: parseFloat(((totalServerErrors / totalRequests) * 100).toFixed(2))
            }
        };
    }

    /**
     * Tạo báo cáo tỷ lệ lỗi
     */
    generateErrorReport(data) {
        const report = [];
        
        report.push('# 📊 BÁO CÁO TỶ LỆ LỖI THEO NHÓM MÃ TRẠNG THÁI\n');
        report.push(`**Thời gian tạo báo cáo:** ${new Date().toLocaleString('vi-VN')}\n`);
        report.push(`**Tổng số routes:** ${data.routes.length}\n`);
        
        // Tổng quan
        report.push('## 📈 Tổng quan tỷ lệ lỗi\n');
        report.push(`- **Tổng số requests:** ${data.summary.totalRequests.toLocaleString()}`);
        report.push(`- **Tổng số lỗi:** ${data.summary.totalErrors.toLocaleString()}`);
        report.push(`- **Tỷ lệ lỗi tổng thể:** ${data.summary.overallErrorRate}%`);
        report.push(`- **Tỷ lệ lỗi Client (4xx):** ${data.summary.clientErrorRate}%`);
        report.push(`- **Tỷ lệ lỗi Server (5xx):** ${data.summary.serverErrorRate}%\n`);
        
        // Phân bố theo nhóm mã trạng thái
        report.push('## 🎯 Phân bố theo nhóm mã trạng thái\n');
        report.push('| Nhóm | Mô tả | Tỷ lệ | Màu sắc |');
        report.push('|------|-------|-------|---------|');
        report.push(`| 2xx | Thành công | ${(100 - data.summary.overallErrorRate).toFixed(2)}% | 🟢 |`);
        report.push(`| 3xx | Chuyển hướng | - | 🔵 |`);
        report.push(`| 4xx | Lỗi Client | ${data.summary.clientErrorRate}% | 🟡 |`);
        report.push(`| 5xx | Lỗi Server | ${data.summary.serverErrorRate}% | 🔴 |\n`);
        
        // Top 10 routes có tỷ lệ lỗi cao nhất
        const highErrorRoutes = data.routes.filter(r => r.errorRate > 0).slice(0, 10);
        if (highErrorRoutes.length > 0) {
            report.push('## ⚠️ Top 10 Routes có tỷ lệ lỗi cao nhất\n');
            report.push('| Route | Method | Requests | Tỷ lệ lỗi | 4xx | 5xx | Ví dụ |');
            report.push('|-------|--------|----------|-----------|-----|-----|-------|');
            
            highErrorRoutes.forEach(route => {
                const routeName = route.url.length > 30 ? route.url.substring(0, 27) + '...' : route.url;
                const clientErrors = route.statusGroups['4xx']?.count || 0;
                const serverErrors = route.statusGroups['5xx']?.count || 0;
                const example = route.examples[0] || '';
                const shortExample = example.length > 20 ? example.substring(0, 17) + '...' : example;
                
                report.push(`| ${routeName} | ${route.method} | ${route.totalRequests} | ${route.errorRate}% | ${clientErrors} | ${serverErrors} | ${shortExample} |`);
            });
            report.push('');
        }
        
        // Routes có lỗi Server (5xx)
        const serverErrorRoutes = data.routes.filter(r => r.serverErrorRate > 0);
        if (serverErrorRoutes.length > 0) {
            report.push('## 🔴 Routes có lỗi Server (5xx)\n');
            report.push('| Route | Method | Requests | Tỷ lệ 5xx | Số lỗi 5xx |');
            report.push('|-------|--------|----------|-----------|------------|');
            
            serverErrorRoutes.slice(0, 10).forEach(route => {
                const routeName = route.url.length > 30 ? route.url.substring(0, 27) + '...' : route.url;
                const serverErrors = route.statusGroups['5xx']?.count || 0;
                report.push(`| ${routeName} | ${route.method} | ${route.totalRequests} | ${route.serverErrorRate}% | ${serverErrors} |`);
            });
            report.push('');
        }
        
        // Routes có lỗi Client (4xx)
        const clientErrorRoutes = data.routes.filter(r => r.clientErrorRate > 0);
        if (clientErrorRoutes.length > 0) {
            report.push('## 🟡 Routes có lỗi Client (4xx)\n');
            report.push('| Route | Method | Requests | Tỷ lệ 4xx | Số lỗi 4xx |');
            report.push('|-------|--------|----------|-----------|------------|');
            
            clientErrorRoutes.slice(0, 10).forEach(route => {
                const routeName = route.url.length > 30 ? route.url.substring(0, 27) + '...' : route.url;
                const clientErrors = route.statusGroups['4xx']?.count || 0;
                report.push(`| ${routeName} | ${route.method} | ${route.totalRequests} | ${route.clientErrorRate}% | ${clientErrors} |`);
            });
            report.push('');
        }
        
        // Chi tiết từng route có lỗi
        const routesWithErrors = data.routes.filter(r => r.errorRate > 0);
        if (routesWithErrors.length > 0) {
            report.push('## 📋 Chi tiết routes có lỗi\n');
            
            routesWithErrors.slice(0, 20).forEach((route, index) => {
                report.push(`### ${index + 1}. ${route.route}\n`);
                report.push(`**URL mẫu:** ${route.examples.join(', ')}\n`);
                report.push(`**Tổng requests:** ${route.totalRequests.toLocaleString()}\n`);
                report.push(`**Tỷ lệ lỗi:** ${route.errorRate}%\n`);
                
                report.push('**Phân bố mã trạng thái:**\n');
                for (const [group, info] of Object.entries(route.statusGroups)) {
                    if (info.count > 0) {
                        const groupInfo = this.statusGroups[group] || { name: 'Unknown', color: '⚪' };
                        report.push(`- ${groupInfo.color} ${groupInfo.name} (${group}): ${info.count} requests (${info.percentage}%)`);
                    }
                }
                
                // Chi tiết mã trạng thái cụ thể
                const statusDetails = [];
                for (const [statusCode, count] of route.statusGroups) {
                    if (count > 0) {
                        statusDetails.push(`${statusCode} (${count})`);
                    }
                }
                if (statusDetails.length > 0) {
                    report.push(`\n**Mã trạng thái:** ${statusDetails.join(', ')}\n`);
                }
                
                report.push('---\n');
            });
        }
        
        // Khuyến nghị
        report.push('## 💡 Khuyến nghị khắc phục lỗi\n');
        
        if (data.summary.serverErrorRate > 1) {
            report.push('### 🚨 Ưu tiên cao - Lỗi Server (5xx):');
            report.push('- Kiểm tra logs lỗi chi tiết');
            report.push('- Xem xét database connections');
            report.push('- Kiểm tra memory và CPU usage');
            report.push('- Review code xử lý exceptions\n');
        }
        
        if (data.summary.clientErrorRate > 5) {
            report.push('### ⚠️ Ưu tiên trung bình - Lỗi Client (4xx):');
            report.push('- Kiểm tra validation input');
            report.push('- Cải thiện error handling');
            report.push('- Review authentication/authorization');
            report.push('- Kiểm tra API documentation\n');
        }
        
        if (data.summary.overallErrorRate < 1) {
            report.push('### ✅ Điểm tốt:');
            report.push('- Tỷ lệ lỗi tổng thể thấp (< 1%)');
            report.push('- Hệ thống ổn định');
        } else if (data.summary.overallErrorRate < 5) {
            report.push('### 🟡 Cần cải thiện:');
            report.push('- Tỷ lệ lỗi ở mức chấp nhận được (1-5%)');
            report.push('- Nên giảm xuống dưới 1%');
        } else {
            report.push('### 🔴 Cần khắc phục ngay:');
            report.push('- Tỷ lệ lỗi cao (> 5%)');
            report.push('- Cần review toàn bộ hệ thống');
        }
        
        return report.join('\n');
    }

    /**
     * Lưu báo cáo
     */
    saveReport(report, filename = null) {
        if (!filename) {
            const timestamp = new Date().toISOString().split('T')[0];
            filename = `error-rate-analysis-${timestamp}.md`;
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
            console.log('🚀 Bắt đầu phân tích tỷ lệ lỗi theo nhóm mã trạng thái...\n');
            
            // Phân tích logs
            const logStats = this.analyzeAllLogs();
            
            if (logStats.totalValid === 0) {
                console.log('❌ Không tìm thấy dữ liệu log hợp lệ!');
                return;
            }
            
            // Tính toán thống kê
            const data = this.calculateErrorRates();
            
            // Tạo báo cáo
            const report = this.generateErrorReport(data);
            
            // Lưu báo cáo
            const reportPath = this.saveReport(report);
            
            // In tóm tắt ra console
            console.log('\n' + '='.repeat(80));
            console.log('📊 TÓM TẮT PHÂN TÍCH TỶ LỆ LỖI');
            console.log('='.repeat(80));
            console.log(`📁 Files đã phân tích: ${logStats.filesAnalyzed}`);
            console.log(`📝 Tổng dòng log: ${logStats.totalValid.toLocaleString()}`);
            console.log(`🛣️  Routes được phân tích: ${data.routes.length}`);
            console.log(`📊 Tỷ lệ lỗi tổng thể: ${data.summary.overallErrorRate}%`);
            console.log(`🟡 Tỷ lệ lỗi Client (4xx): ${data.summary.clientErrorRate}%`);
            console.log(`🔴 Tỷ lệ lỗi Server (5xx): ${data.summary.serverErrorRate}%`);
            console.log(`📄 Báo cáo chi tiết: ${reportPath}`);
            
            // Top 5 routes có lỗi
            const errorRoutes = data.routes.filter(r => r.errorRate > 0).slice(0, 5);
            if (errorRoutes.length > 0) {
                console.log('\n⚠️  Top 5 Routes có lỗi:');
                errorRoutes.forEach((route, index) => {
                    console.log(`${index + 1}. ${route.route} - ${route.errorRate}% (${route.totalRequests} requests)`);
                });
            }
            
            console.log('\n✅ Hoàn thành phân tích!');
            
        } catch (error) {
            console.error('❌ Lỗi trong quá trình phân tích:', error);
        }
    }
}

// Chạy script nếu được gọi trực tiếp
if (require.main === module) {
    const analyzer = new ErrorRateAnalyzer();
    analyzer.run();
}

module.exports = ErrorRateAnalyzer;
