const fs = require('fs');
const path = require('path');

/**
 * Script hiển thị nhanh thống kê response time từ báo cáo chi tiết
 */

class QuickResponseStats {
    constructor() {
        this.reportsDir = path.join(__dirname, '..', 'reports');
    }

    /**
     * Tìm và đọc báo cáo chi tiết mới nhất
     */
    findAndReadLatestReport() {
        const files = fs.readdirSync(this.reportsDir)
            .filter(file => file.startsWith('response-time-percentiles-') && file.endsWith('.md'))
            .sort()
            .reverse();
        
        if (files.length === 0) {
            console.log('❌ Không tìm thấy báo cáo response time!');
            return null;
        }
        
        const latestFile = path.join(this.reportsDir, files[0]);
        console.log(`📖 Đọc báo cáo: ${files[0]}`);
        
        return fs.readFileSync(latestFile, 'utf8');
    }

    /**
     * Trích xuất thông tin từ báo cáo
     */
    extractStats(content) {
        const lines = content.split('\n');
        const stats = {
            totalRequests: 0,
            totalRoutes: 0,
            avgResponseTime: 0,
            topRoutes: [],
            slowestRoutes: []
        };
        
        // Tìm thông tin tổng quan
        for (const line of lines) {
            if (line.includes('Tổng số requests:')) {
                const match = line.match(/[\d,]+/);
                if (match) {
                    stats.totalRequests = parseInt(match[0].replace(/,/g, ''));
                }
            }
            if (line.includes('Tổng số routes:')) {
                const match = line.match(/\d+/);
                if (match) {
                    stats.totalRoutes = parseInt(match[0]);
                }
            }
            if (line.includes('Thời gian đáp ứng trung bình:')) {
                const match = line.match(/[\d.]+/);
                if (match) {
                    stats.avgResponseTime = parseFloat(match[0]);
                }
            }
        }
        
        // Tìm top routes table
        let inTopRoutesTable = false;
        for (const line of lines) {
            if (line.includes('Top 10 Routes có nhiều request nhất')) {
                inTopRoutesTable = true;
                continue;
            }
            if (line.includes('Top 10 Routes chậm nhất')) {
                inTopRoutesTable = false;
                break;
            }
            
            if (inTopRoutesTable && line.includes('|') && !line.includes('---') && !line.includes('Route |')) {
                const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
                if (cells.length >= 8) {
                    stats.topRoutes.push({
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
            }
        }
        
        // Tìm slowest routes table
        let inSlowestRoutesTable = false;
        for (const line of lines) {
            if (line.includes('Top 10 Routes chậm nhất')) {
                inSlowestRoutesTable = true;
                continue;
            }
            if (line.includes('Chi tiết từng Route')) {
                inSlowestRoutesTable = false;
                break;
            }
            
            if (inSlowestRoutesTable && line.includes('|') && !line.includes('---') && !line.includes('Route |')) {
                const cells = line.split('|').map(cell => cell.trim()).filter(cell => cell);
                if (cells.length >= 6) {
                    stats.slowestRoutes.push({
                        route: cells[0],
                        method: cells[1],
                        requests: parseInt(cells[2].replace(/,/g, '')),
                        p95: parseFloat(cells[3]) || 0,
                        p99: parseFloat(cells[4]) || 0,
                        max: parseInt(cells[5]) || 0
                    });
                }
            }
        }
        
        return stats;
    }

    /**
     * Hiển thị thống kê
     */
    displayStats(stats) {
        console.log('\n' + '='.repeat(80));
        console.log('📊 THỐNG KÊ PHÂN VỊ THỜI GIAN ĐÁP ỨNG THEO ROUTE');
        console.log('='.repeat(80));
        
        console.log(`\n📈 TỔNG QUAN:`);
        console.log(`   • Tổng số requests: ${stats.totalRequests.toLocaleString()}`);
        console.log(`   • Số routes được phân tích: ${stats.totalRoutes.toLocaleString()}`);
        console.log(`   • Thời gian đáp ứng trung bình: ${stats.avgResponseTime.toFixed(2)}ms`);
        
        console.log(`\n🔥 TOP 10 ROUTES CÓ NHIỀU REQUEST NHẤT:`);
        console.log('┌─────────────────────────────────────────────────────────────────────────────────┐');
        console.log('│ Route                                    │ Method │ Requests │ P50  │ P90  │ P95  │ P99  │');
        console.log('├─────────────────────────────────────────────────────────────────────────────────┤');
        
        stats.topRoutes.slice(0, 10).forEach(route => {
            const routeName = route.route.length > 35 ? route.route.substring(0, 32) + '...' : route.route;
            const padding = ' '.repeat(40 - routeName.length);
            console.log(`│ ${routeName}${padding} │ ${route.method.padEnd(6)} │ ${route.requests.toString().padStart(8)} │ ${route.p50.toFixed(0).padStart(4)} │ ${route.p90.toFixed(0).padStart(4)} │ ${route.p95.toFixed(0).padStart(4)} │ ${route.p99.toFixed(0).padStart(4)} │`);
        });
        
        console.log('└─────────────────────────────────────────────────────────────────────────────────┘');
        
        if (stats.slowestRoutes.length > 0) {
            console.log(`\n⚠️  TOP 10 ROUTES CHẬM NHẤT (P95):`);
            console.log('┌─────────────────────────────────────────────────────────────────────────────────┐');
            console.log('│ Route                                    │ Method │ Requests │ P95  │ P99  │ Max  │');
            console.log('├─────────────────────────────────────────────────────────────────────────────────┤');
            
            stats.slowestRoutes.slice(0, 10).forEach(route => {
                const routeName = route.route.length > 35 ? route.route.substring(0, 32) + '...' : route.route;
                const padding = ' '.repeat(40 - routeName.length);
                console.log(`│ ${routeName}${padding} │ ${route.method.padEnd(6)} │ ${route.requests.toString().padStart(8)} │ ${route.p95.toFixed(0).padStart(4)} │ ${route.p99.toFixed(0).padStart(4)} │ ${route.max.toString().padStart(4)} │`);
            });
            
            console.log('└─────────────────────────────────────────────────────────────────────────────────┘');
        }
        
        // Phân tích hiệu suất
        const fastRoutes = stats.topRoutes.filter(r => r.p95 < 100).length;
        const mediumRoutes = stats.topRoutes.filter(r => r.p95 >= 100 && r.p95 < 500).length;
        const slowRoutes = stats.topRoutes.filter(r => r.p95 >= 500 && r.p95 < 1000).length;
        const verySlowRoutes = stats.topRoutes.filter(r => r.p95 >= 1000).length;
        
        console.log(`\n🎯 PHÂN TÍCH HIỆU SUẤT:`);
        console.log(`   ⚡ Routes nhanh (P95 < 100ms): ${fastRoutes}`);
        console.log(`   🟡 Routes trung bình (100-500ms): ${mediumRoutes}`);
        console.log(`   🟠 Routes chậm (500-1000ms): ${slowRoutes}`);
        console.log(`   🔴 Routes rất chậm (P95 > 1000ms): ${verySlowRoutes}`);
        
        // Khuyến nghị
        console.log(`\n💡 KHUYẾN NGHỊ:`);
        if (verySlowRoutes > 0) {
            console.log(`   🚨 Ưu tiên cao: Tối ưu ${verySlowRoutes} routes có P95 > 1000ms`);
        }
        if (stats.avgResponseTime > 200) {
            console.log(`   ⚠️  Cần cải thiện: Thời gian đáp ứng trung bình cao (${stats.avgResponseTime.toFixed(1)}ms)`);
        }
        if (fastRoutes > stats.topRoutes.length * 0.7) {
            console.log(`   ✅ Tốt: ${Math.round(fastRoutes / stats.topRoutes.length * 100)}% routes có hiệu suất tốt`);
        }
        
        console.log('\n' + '='.repeat(80));
    }

    /**
     * Chạy phân tích
     */
    run() {
        try {
            console.log('🚀 Bắt đầu phân tích thống kê response time...\n');
            
            const content = this.findAndReadLatestReport();
            if (!content) return;
            
            const stats = this.extractStats(content);
            this.displayStats(stats);
            
            console.log('\n✅ Hoàn thành phân tích!');
            
        } catch (error) {
            console.error('❌ Lỗi trong quá trình phân tích:', error);
        }
    }
}

// Chạy script nếu được gọi trực tiếp
if (require.main === module) {
    const analyzer = new QuickResponseStats();
    analyzer.run();
}

module.exports = QuickResponseStats;
