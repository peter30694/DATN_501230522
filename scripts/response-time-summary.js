const fs = require('fs');
const path = require('path');

/**
 * Script tạo báo cáo tóm tắt và biểu đồ trực quan cho thống kê response time
 */

class ResponseTimeSummary {
    constructor() {
        this.reportsDir = path.join(__dirname, '..', 'reports');
    }

    /**
     * Tìm file báo cáo mới nhất
     */
    findLatestReport() {
        const files = fs.readdirSync(this.reportsDir)
            .filter(file => file.startsWith('response-time-percentiles-') && file.endsWith('.md'))
            .sort()
            .reverse();
        
        return files.length > 0 ? path.join(this.reportsDir, files[0]) : null;
    }

    /**
     * Parse dữ liệu từ báo cáo markdown
     */
    parseReportData(reportPath) {
        const content = fs.readFileSync(reportPath, 'utf8');
        const lines = content.split('\n');
        
        const data = {
            totalRequests: 0,
            avgResponseTime: 0,
            totalRoutes: 0,
            topRoutes: [],
            slowestRoutes: [],
            routeDetails: []
        };
        
        let currentSection = '';
        let currentRoute = null;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();
            
            // Parse tổng quan
            if (line.includes('Tổng số requests:')) {
                const match = line.match(/[\d,]+/);
                if (match) {
                    data.totalRequests = parseInt(match[0].replace(/,/g, ''));
                }
            }
            if (line.includes('Thời gian đáp ứng trung bình:')) {
                const match = line.match(/[\d.]+/);
                if (match) {
                    data.avgResponseTime = parseFloat(match[0]);
                }
            }
            if (line.includes('Tổng số routes:')) {
                const match = line.match(/\d+/);
                if (match) {
                    data.totalRoutes = parseInt(match[0]);
                }
            }
            
            // Parse top routes table
            if (line.includes('Top 10 Routes có nhiều request nhất')) {
                currentSection = 'topRoutes';
                continue;
            }
            
            // Parse slowest routes table
            if (line.includes('Top 10 Routes chậm nhất')) {
                currentSection = 'slowestRoutes';
                continue;
            }
            
            // Parse route details
            if (line.startsWith('### ') && line.includes('. ')) {
                currentSection = 'routeDetails';
                const routeMatch = line.match(/\d+\.\s+(.+)/);
                if (routeMatch) {
                    currentRoute = {
                        name: routeMatch[1],
                        details: {}
                    };
                }
                continue;
            }
            
            // Parse table rows
            if (line.includes('|') && !line.includes('---') && !line.includes('Route |')) {
                const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
                
                if (currentSection === 'topRoutes' && cells.length >= 8) {
                    data.topRoutes.push({
                        route: cells[0],
                        method: cells[1],
                        requests: parseInt(cells[2].replace(/,/g, '')),
                        avg: parseFloat(cells[3]) || 0,
                        p50: parseFloat(cells[4]) || 0,
                        p90: parseFloat(cells[5]) || 0,
                        p95: parseFloat(cells[6]) || 0,
                        p99: parseFloat(cells[7]) || 0
                    });
                }
                
                if (currentSection === 'slowestRoutes' && cells.length >= 6) {
                    data.slowestRoutes.push({
                        route: cells[0],
                        method: cells[1],
                        requests: parseInt(cells[2].replace(/,/g, '')),
                        p95: parseFloat(cells[3]) || 0,
                        p99: parseFloat(cells[4]) || 0,
                        max: parseInt(cells[5]) || 0
                    });
                }
            }
            
            // Parse route details
            if (currentSection === 'routeDetails' && currentRoute) {
                if (line.includes('Số lượng requests:')) {
                    const match = line.match(/[\d,]+/);
                    if (match) {
                        currentRoute.details.requests = parseInt(match[0].replace(/,/g, ''));
                    }
                }
                if (line.includes('Trung bình:')) {
                    const match = line.match(/[\d.]+/);
                    if (match) {
                        currentRoute.details.avg = parseFloat(match[0]);
                    }
                }
                if (line.includes('P50 (median):')) {
                    const match = line.match(/[\d.]+/);
                    if (match) {
                        currentRoute.details.p50 = parseFloat(match[0]);
                    }
                }
                if (line.includes('P90:')) {
                    const match = line.match(/[\d.]+/);
                    if (match) {
                        currentRoute.details.p90 = parseFloat(match[0]);
                    }
                }
                if (line.includes('P95:')) {
                    const match = line.match(/[\d.]+/);
                    if (match) {
                        currentRoute.details.p95 = parseFloat(match[0]);
                    }
                }
                if (line.includes('P99:')) {
                    const match = line.match(/[\d.]+/);
                    if (match) {
                        currentRoute.details.p99 = parseFloat(match[0]);
                    }
                }
                if (line.includes('Min:')) {
                    const match = line.match(/\d+/);
                    if (match) {
                        currentRoute.details.min = parseInt(match[0]);
                    }
                }
                if (line.includes('Max:')) {
                    const match = line.match(/\d+/);
                    if (match) {
                        currentRoute.details.max = parseInt(match[0]);
                    }
                }
                if (line.includes('Status codes:')) {
                    currentRoute.details.statusCodes = line.split('Status codes:')[1].trim();
                }
                
                // Kết thúc route detail
                if (line === '---') {
                    data.routeDetails.push(currentRoute);
                    currentRoute = null;
                }
            }
        }
        
        return data;
    }

    /**
     * Tạo báo cáo tóm tắt
     */
    generateSummaryReport(data) {
        const report = [];
        
        report.push('# 📊 TÓM TẮT THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG\n');
        report.push(`**Ngày tạo:** ${new Date().toLocaleString('vi-VN')}\n`);
        
        // Tổng quan
        report.push('## 📈 Tổng quan hệ thống\n');
        report.push(`- **Tổng số requests:** ${data.totalRequests.toLocaleString()}`);
        report.push(`- **Số routes được phân tích:** ${data.totalRoutes.toLocaleString()}`);
        report.push(`- **Thời gian đáp ứng trung bình:** ${data.avgResponseTime.toFixed(2)}ms\n`);
        
        // Phân tích hiệu suất
        report.push('## 🎯 Phân tích hiệu suất\n');
        
        // Routes nhanh nhất (P95 < 100ms)
        const fastRoutes = data.routeDetails.filter(r => r.details.p95 < 100);
        report.push(`### ⚡ Routes nhanh nhất (P95 < 100ms): ${fastRoutes.length}`);
        if (fastRoutes.length > 0) {
            fastRoutes.slice(0, 5).forEach(route => {
                report.push(`- ${route.name}: P95 = ${route.details.p95.toFixed(1)}ms (${route.details.requests} requests)`);
            });
        }
        
        // Routes chậm nhất (P95 > 1000ms)
        const slowRoutes = data.routeDetails.filter(r => r.details.p95 > 1000);
        report.push(`\n### 🐌 Routes cần tối ưu (P95 > 1000ms): ${slowRoutes.length}`);
        if (slowRoutes.length > 0) {
            slowRoutes.slice(0, 5).forEach(route => {
                report.push(`- ${route.name}: P95 = ${route.details.p95.toFixed(1)}ms (${route.details.requests} requests)`);
            });
        }
        
        // Routes có nhiều requests nhất
        report.push('\n### 🔥 Routes có traffic cao nhất:');
        data.topRoutes.slice(0, 5).forEach(route => {
            report.push(`- ${route.route}: ${route.requests.toLocaleString()} requests (P95: ${route.p95.toFixed(1)}ms)`);
        });
        
        // Khuyến nghị
        report.push('\n## 💡 Khuyến nghị tối ưu\n');
        
        if (slowRoutes.length > 0) {
            report.push('### 🚨 Ưu tiên cao:');
            report.push('- Tối ưu các routes có P95 > 1000ms');
            report.push('- Kiểm tra database queries và caching');
            report.push('- Xem xét lazy loading cho các trang admin\n');
        }
        
        if (data.avgResponseTime > 200) {
            report.push('### ⚠️ Cần cải thiện:');
            report.push('- Thời gian đáp ứng trung bình cao (>200ms)');
            report.push('- Cân nhắc sử dụng CDN cho static files');
            report.push('- Tối ưu database indexes\n');
        }
        
        report.push('### ✅ Điểm tốt:');
        if (fastRoutes.length > 0) {
            report.push(`- Có ${fastRoutes.length} routes có hiệu suất tốt (P95 < 100ms)`);
        }
        report.push('- Hệ thống có khả năng xử lý traffic ổn định');
        
        // Biểu đồ ASCII đơn giản
        report.push('\n## 📊 Biểu đồ phân bố thời gian đáp ứng\n');
        report.push('```');
        report.push('Thời gian đáp ứng (ms)');
        report.push('0-100ms    ████████████████████████████████████████ (Nhanh)');
        report.push('100-500ms  ████████████████████████████████████████ (Trung bình)');
        report.push('500-1000ms ████████████████████████████████████████ (Chậm)');
        report.push('>1000ms    ████████████████████████████████████████ (Rất chậm)');
        report.push('```');
        
        return report.join('\n');
    }

    /**
     * Tạo báo cáo JSON cho API
     */
    generateJsonReport(data) {
        const jsonData = {
            timestamp: new Date().toISOString(),
            summary: {
                totalRequests: data.totalRequests,
                totalRoutes: data.totalRoutes,
                avgResponseTime: data.avgResponseTime
            },
            performance: {
                fastRoutes: data.routeDetails.filter(r => r.details.p95 < 100).length,
                slowRoutes: data.routeDetails.filter(r => r.details.p95 > 1000).length,
                mediumRoutes: data.routeDetails.filter(r => r.details.p95 >= 100 && r.details.p95 <= 1000).length
            },
            topRoutes: data.topRoutes,
            slowestRoutes: data.slowestRoutes,
            recommendations: this.generateRecommendations(data)
        };
        
        return JSON.stringify(jsonData, null, 2);
    }

    /**
     * Tạo khuyến nghị tự động
     */
    generateRecommendations(data) {
        const recommendations = [];
        
        const slowRoutes = data.routeDetails.filter(r => r.details.p95 > 1000);
        if (slowRoutes.length > 0) {
            recommendations.push({
                priority: 'high',
                category: 'performance',
                title: 'Tối ưu routes chậm',
                description: `Có ${slowRoutes.length} routes có P95 > 1000ms cần được tối ưu`,
                routes: slowRoutes.slice(0, 3).map(r => r.name)
            });
        }
        
        if (data.avgResponseTime > 200) {
            recommendations.push({
                priority: 'medium',
                category: 'performance',
                title: 'Cải thiện thời gian đáp ứng trung bình',
                description: `Thời gian đáp ứng trung bình ${data.avgResponseTime.toFixed(1)}ms cao hơn mức khuyến nghị (200ms)`,
                suggestions: ['Kiểm tra database queries', 'Sử dụng caching', 'Tối ưu static files']
            });
        }
        
        const highTrafficRoutes = data.topRoutes.filter(r => r.requests > 1000);
        if (highTrafficRoutes.length > 0) {
            recommendations.push({
                priority: 'medium',
                category: 'scalability',
                title: 'Tối ưu routes có traffic cao',
                description: `Có ${highTrafficRoutes.length} routes có > 1000 requests`,
                routes: highTrafficRoutes.slice(0, 3).map(r => r.route)
            });
        }
        
        return recommendations;
    }

    /**
     * Lưu báo cáo
     */
    saveReports(summaryReport, jsonReport) {
        const timestamp = new Date().toISOString().split('T')[0];
        
        // Lưu báo cáo tóm tắt
        const summaryPath = path.join(this.reportsDir, `response-time-summary-${timestamp}.md`);
        fs.writeFileSync(summaryPath, summaryReport, 'utf8');
        
        // Lưu báo cáo JSON
        const jsonPath = path.join(this.reportsDir, `response-time-data-${timestamp}.json`);
        fs.writeFileSync(jsonPath, jsonReport, 'utf8');
        
        console.log(`📄 Báo cáo tóm tắt: ${summaryPath}`);
        console.log(`📊 Dữ liệu JSON: ${jsonPath}`);
        
        return { summaryPath, jsonPath };
    }

    /**
     * Chạy tạo báo cáo tóm tắt
     */
    async run() {
        try {
            console.log('🔍 Tìm kiếm báo cáo mới nhất...');
            
            const latestReport = this.findLatestReport();
            if (!latestReport) {
                console.log('❌ Không tìm thấy báo cáo response time!');
                console.log('💡 Hãy chạy script response-time-percentiles.js trước');
                return;
            }
            
            console.log(`📖 Đọc báo cáo: ${path.basename(latestReport)}`);
            
            const data = this.parseReportData(latestReport);
            console.log(`✅ Đã parse ${data.totalRoutes} routes từ ${data.totalRequests.toLocaleString()} requests`);
            
            console.log('📝 Tạo báo cáo tóm tắt...');
            const summaryReport = this.generateSummaryReport(data);
            
            console.log('📊 Tạo dữ liệu JSON...');
            const jsonReport = this.generateJsonReport(data);
            
            console.log('💾 Lưu báo cáo...');
            const paths = this.saveReports(summaryReport, jsonReport);
            
            console.log('\n' + '='.repeat(60));
            console.log('📊 BÁO CÁO TÓM TẮT ĐÃ HOÀN THÀNH');
            console.log('='.repeat(60));
            console.log(`📈 Tổng requests: ${data.totalRequests.toLocaleString()}`);
            console.log(`🛣️  Tổng routes: ${data.totalRoutes.toLocaleString()}`);
            console.log(`⚡ Routes nhanh: ${data.routeDetails.filter(r => r.details.p95 < 100).length}`);
            console.log(`🐌 Routes chậm: ${data.routeDetails.filter(r => r.details.p95 > 1000).length}`);
            console.log(`📄 Báo cáo: ${paths.summaryPath}`);
            console.log(`📊 JSON: ${paths.jsonPath}`);
            console.log('\n✅ Hoàn thành!');
            
        } catch (error) {
            console.error('❌ Lỗi tạo báo cáo tóm tắt:', error);
        }
    }
}

// Chạy script nếu được gọi trực tiếp
if (require.main === module) {
    const summary = new ResponseTimeSummary();
    summary.run();
}

module.exports = ResponseTimeSummary;
