const fs = require('fs');
const path = require('path');

/**
 * Script phân tích thời gian khởi động và kết nối database từ app logs
 */

class StartupTimeAnalyzer {
    constructor() {
        this.logsDir = path.join(__dirname, '..', 'logs');
        this.startupData = [];
        this.dbConnectionData = [];
    }

    /**
     * Phân tích một file app log
     */
    analyzeAppLogFile(filePath) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const lines = content.split('\n').filter(line => line.trim());
            
            let processedLines = 0;
            let startupLines = 0;
            let dbLines = 0;
            
            for (const line of lines) {
                processedLines++;
                
                // Tìm thông tin khởi động
                if (this.isStartupLine(line)) {
                    startupLines++;
                    const startupInfo = this.parseStartupLine(line);
                    if (startupInfo) {
                        this.startupData.push({
                            ...startupInfo,
                            file: path.basename(filePath),
                            lineNumber: processedLines
                        });
                    }
                }
                
                // Tìm thông tin kết nối database
                if (this.isDatabaseLine(line)) {
                    dbLines++;
                    const dbInfo = this.parseDatabaseLine(line);
                    if (dbInfo) {
                        this.dbConnectionData.push({
                            ...dbInfo,
                            file: path.basename(filePath),
                            lineNumber: processedLines
                        });
                    }
                }
            }
            
            console.log(`✓ Đã xử lý file: ${path.basename(filePath)} - ${processedLines} dòng (${startupLines} startup, ${dbLines} DB)`);
            return { processedLines, startupLines, dbLines };
        } catch (error) {
            console.error(`Lỗi đọc file ${filePath}:`, error.message);
            return { processedLines: 0, startupLines: 0, dbLines: 0 };
        }
    }

    /**
     * Kiểm tra xem dòng log có phải là thông tin khởi động không
     */
    isStartupLine(line) {
        const startupKeywords = [
            'Starting server',
            'Server started',
            'Listening on port',
            'Server initialization',
            'Express app created',
            'Session middleware',
            'Body parser configured',
            'Static files',
            'Routes configured',
            'Database connected',
            'MongoDB connected',
            'Connected to MongoDB'
        ];
        
        return startupKeywords.some(keyword => 
            line.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    /**
     * Kiểm tra xem dòng log có phải là thông tin database không
     */
    isDatabaseLine(line) {
        const dbKeywords = [
            'database',
            'mongodb',
            'mongoose',
            'connection',
            'connected',
            'disconnected',
            'error.*database',
            'error.*mongodb',
            'error.*mongoose'
        ];
        
        return dbKeywords.some(keyword => 
            line.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    /**
     * Parse thông tin khởi động từ dòng log
     */
    parseStartupLine(line) {
        try {
            // Trích xuất timestamp
            const timestampMatch = line.match(/\[(\d{2}:\d{2}:\d{2})\s+(\d{2}\/\d{2}\/\d{4})\]/);
            if (!timestampMatch) return null;
            
            const [, time, date] = timestampMatch;
            const timestamp = new Date(`${date} ${time}`);
            
            // Trích xuất thông tin khởi động
            const startupInfo = {
                timestamp,
                time,
                date,
                message: line.trim(),
                type: this.getStartupType(line)
            };
            
            // Trích xuất thời gian nếu có
            const timeMatch = line.match(/(\d+(?:\.\d+)?)\s*(ms|s|seconds?)/i);
            if (timeMatch) {
                startupInfo.duration = parseFloat(timeMatch[1]);
                startupInfo.durationUnit = timeMatch[2];
            }
            
            return startupInfo;
        } catch (error) {
            return null;
        }
    }

    /**
     * Parse thông tin database từ dòng log
     */
    parseDatabaseLine(line) {
        try {
            // Trích xuất timestamp
            const timestampMatch = line.match(/\[(\d{2}:\d{2}:\d{2})\s+(\d{2}\/\d{2}\/\d{4})\]/);
            if (!timestampMatch) return null;
            
            const [, time, date] = timestampMatch;
            const timestamp = new Date(`${date} ${time}`);
            
            // Trích xuất thông tin database
            const dbInfo = {
                timestamp,
                time,
                date,
                message: line.trim(),
                type: this.getDatabaseType(line),
                isError: line.toLowerCase().includes('error')
            };
            
            // Trích xuất thời gian kết nối nếu có
            const timeMatch = line.match(/(\d+(?:\.\d+)?)\s*(ms|s|seconds?)/i);
            if (timeMatch) {
                dbInfo.duration = parseFloat(timeMatch[1]);
                dbInfo.durationUnit = timeMatch[2];
            }
            
            return dbInfo;
        } catch (error) {
            return null;
        }
    }

    /**
     * Xác định loại thông tin khởi động
     */
    getStartupType(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('starting server')) return 'server_start';
        if (lowerLine.includes('server started')) return 'server_ready';
        if (lowerLine.includes('listening on port')) return 'listening';
        if (lowerLine.includes('express app')) return 'express_init';
        if (lowerLine.includes('session')) return 'session_config';
        if (lowerLine.includes('body parser')) return 'body_parser';
        if (lowerLine.includes('static files')) return 'static_files';
        if (lowerLine.includes('routes')) return 'routes_config';
        if (lowerLine.includes('database') || lowerLine.includes('mongodb')) return 'database_init';
        
        return 'other';
    }

    /**
     * Xác định loại thông tin database
     */
    getDatabaseType(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('connected')) return 'connection_success';
        if (lowerLine.includes('disconnected')) return 'disconnection';
        if (lowerLine.includes('error')) return 'connection_error';
        if (lowerLine.includes('timeout')) return 'timeout';
        if (lowerLine.includes('retry')) return 'retry';
        
        return 'other';
    }

    /**
     * Phân tích tất cả file app log
     */
    analyzeAllAppLogs() {
        console.log('🔍 Bắt đầu phân tích thời gian khởi động và kết nối DB...\n');
        
        const files = fs.readdirSync(this.logsDir)
            .filter(file => file.startsWith('app-') && file.endsWith('.log'))
            .sort();
        
        let totalProcessed = 0;
        let totalStartup = 0;
        let totalDb = 0;
        
        for (const file of files) {
            const filePath = path.join(this.logsDir, file);
            const result = this.analyzeAppLogFile(filePath);
            totalProcessed += result.processedLines;
            totalStartup += result.startupLines;
            totalDb += result.dbLines;
        }
        
        console.log(`\n📊 Tổng kết: ${totalProcessed} dòng log từ ${files.length} files`);
        console.log(`🚀 Thông tin khởi động: ${totalStartup} dòng`);
        console.log(`🗄️  Thông tin database: ${totalDb} dòng\n`);
        
        return { totalProcessed, totalStartup, totalDb, filesAnalyzed: files.length };
    }

    /**
     * Tính toán thống kê thời gian khởi động
     */
    calculateStartupStats() {
        if (this.startupData.length === 0) {
            return { summary: null, details: [] };
        }
        
        // Nhóm theo ngày
        const dailyStats = new Map();
        
        for (const startup of this.startupData) {
            const dateKey = startup.date;
            if (!dailyStats.has(dateKey)) {
                dailyStats.set(dateKey, {
                    date: dateKey,
                    startups: [],
                    totalStartups: 0,
                    avgStartupTime: 0,
                    minStartupTime: Infinity,
                    maxStartupTime: 0
                });
            }
            
            const dayStats = dailyStats.get(dateKey);
            dayStats.startups.push(startup);
            dayStats.totalStartups++;
            
            if (startup.duration) {
                const durationMs = startup.durationUnit === 's' ? startup.duration * 1000 : startup.duration;
                dayStats.minStartupTime = Math.min(dayStats.minStartupTime, durationMs);
                dayStats.maxStartupTime = Math.max(dayStats.maxStartupTime, durationMs);
            }
        }
        
        // Tính trung bình
        for (const [date, stats] of dailyStats) {
            const durations = stats.startups
                .filter(s => s.duration)
                .map(s => s.durationUnit === 's' ? s.duration * 1000 : s.duration);
            
            if (durations.length > 0) {
                stats.avgStartupTime = durations.reduce((sum, d) => sum + d, 0) / durations.length;
            }
        }
        
        return {
            summary: {
                totalDays: dailyStats.size,
                totalStartups: this.startupData.length,
                avgStartupsPerDay: this.startupData.length / dailyStats.size
            },
            details: Array.from(dailyStats.values()).sort((a, b) => new Date(a.date) - new Date(b.date))
        };
    }

    /**
     * Tính toán thống kê kết nối database
     */
    calculateDatabaseStats() {
        if (this.dbConnectionData.length === 0) {
            return { summary: null, details: [] };
        }
        
        // Nhóm theo ngày
        const dailyStats = new Map();
        
        for (const db of this.dbConnectionData) {
            const dateKey = db.date;
            if (!dailyStats.has(dateKey)) {
                dailyStats.set(dateKey, {
                    date: dateKey,
                    connections: [],
                    totalConnections: 0,
                    successfulConnections: 0,
                    failedConnections: 0,
                    avgConnectionTime: 0,
                    minConnectionTime: Infinity,
                    maxConnectionTime: 0
                });
            }
            
            const dayStats = dailyStats.get(dateKey);
            dayStats.connections.push(db);
            dayStats.totalConnections++;
            
            if (db.isError) {
                dayStats.failedConnections++;
            } else {
                dayStats.successfulConnections++;
            }
            
            if (db.duration) {
                const durationMs = db.durationUnit === 's' ? db.duration * 1000 : db.duration;
                dayStats.minConnectionTime = Math.min(dayStats.minConnectionTime, durationMs);
                dayStats.maxConnectionTime = Math.max(dayStats.maxConnectionTime, durationMs);
            }
        }
        
        // Tính trung bình
        for (const [date, stats] of dailyStats) {
            const durations = stats.connections
                .filter(c => c.duration && !c.isError)
                .map(c => c.durationUnit === 's' ? c.duration * 1000 : c.duration);
            
            if (durations.length > 0) {
                stats.avgConnectionTime = durations.reduce((sum, d) => sum + d, 0) / durations.length;
            }
        }
        
        return {
            summary: {
                totalDays: dailyStats.size,
                totalConnections: this.dbConnectionData.length,
                totalSuccessful: this.dbConnectionData.filter(c => !c.isError).length,
                totalFailed: this.dbConnectionData.filter(c => c.isError).length,
                successRate: (this.dbConnectionData.filter(c => !c.isError).length / this.dbConnectionData.length) * 100
            },
            details: Array.from(dailyStats.values()).sort((a, b) => new Date(a.date) - new Date(b.date))
        };
    }

    /**
     * Tạo báo cáo thời gian khởi động và kết nối DB
     */
    generateStartupReport(startupStats, dbStats) {
        const report = [];
        
        report.push('# 🚀 BÁO CÁO THỜI GIAN KHỞI ĐỘNG & KẾT NỐI DATABASE\n');
        report.push(`**Thời gian tạo báo cáo:** ${new Date().toLocaleString('vi-VN')}\n`);
        
        // Tổng quan
        report.push('## 📈 Tổng quan\n');
        
        if (startupStats.summary) {
            report.push(`- **Số ngày phân tích:** ${startupStats.summary.totalDays}`);
            report.push(`- **Tổng số lần khởi động:** ${startupStats.summary.totalStartups}`);
            report.push(`- **Trung bình khởi động/ngày:** ${startupStats.summary.avgStartupsPerDay.toFixed(1)}\n`);
        }
        
        if (dbStats.summary) {
            report.push(`- **Tổng số kết nối DB:** ${dbStats.summary.totalConnections}`);
            report.push(`- **Kết nối thành công:** ${dbStats.summary.totalSuccessful}`);
            report.push(`- **Kết nối thất bại:** ${dbStats.summary.totalFailed}`);
            report.push(`- **Tỷ lệ thành công:** ${dbStats.summary.successRate.toFixed(2)}%\n`);
        }
        
        // Thống kê khởi động theo ngày
        if (startupStats.details.length > 0) {
            report.push('## 🚀 Thống kê khởi động theo ngày\n');
            report.push('| Ngày | Số lần khởi động | Thời gian TB (ms) | Min (ms) | Max (ms) |');
            report.push('|------|------------------|-------------------|----------|----------|');
            
            startupStats.details.forEach(day => {
                const avgTime = day.avgStartupTime > 0 ? day.avgStartupTime.toFixed(1) : 'N/A';
                const minTime = day.minStartupTime !== Infinity ? day.minStartupTime.toFixed(1) : 'N/A';
                const maxTime = day.maxStartupTime > 0 ? day.maxStartupTime.toFixed(1) : 'N/A';
                
                report.push(`| ${day.date} | ${day.totalStartups} | ${avgTime} | ${minTime} | ${maxTime} |`);
            });
            report.push('');
        }
        
        // Thống kê kết nối DB theo ngày
        if (dbStats.details.length > 0) {
            report.push('## 🗄️ Thống kê kết nối Database theo ngày\n');
            report.push('| Ngày | Tổng kết nối | Thành công | Thất bại | Tỷ lệ thành công | Thời gian TB (ms) |');
            report.push('|------|---------------|------------|----------|-------------------|-------------------|');
            
            dbStats.details.forEach(day => {
                const successRate = day.totalConnections > 0 ? 
                    ((day.successfulConnections / day.totalConnections) * 100).toFixed(1) : '0';
                const avgTime = day.avgConnectionTime > 0 ? day.avgConnectionTime.toFixed(1) : 'N/A';
                
                report.push(`| ${day.date} | ${day.totalConnections} | ${day.successfulConnections} | ${day.failedConnections} | ${successRate}% | ${avgTime} |`);
            });
            report.push('');
        }
        
        // Chi tiết các lần khởi động
        if (this.startupData.length > 0) {
            report.push('## 📋 Chi tiết các lần khởi động\n');
            
            // Nhóm theo ngày
            const dailyStartups = new Map();
            for (const startup of this.startupData) {
                if (!dailyStartups.has(startup.date)) {
                    dailyStartups.set(startup.date, []);
                }
                dailyStartups.get(startup.date).push(startup);
            }
            
            for (const [date, startups] of dailyStartups) {
                report.push(`### ${date}\n`);
                
                startups.forEach((startup, index) => {
                    report.push(`#### ${index + 1}. ${startup.time} - ${startup.type}\n`);
                    report.push(`**Message:** ${startup.message}\n`);
                    if (startup.duration) {
                        report.push(`**Thời gian:** ${startup.duration} ${startup.durationUnit}\n`);
                    }
                    report.push('---\n');
                });
            }
        }
        
        // Chi tiết các lần kết nối DB
        if (this.dbConnectionData.length > 0) {
            report.push('## 🗄️ Chi tiết các lần kết nối Database\n');
            
            // Nhóm theo ngày
            const dailyConnections = new Map();
            for (const connection of this.dbConnectionData) {
                if (!dailyConnections.has(connection.date)) {
                    dailyConnections.set(connection.date, []);
                }
                dailyConnections.get(connection.date).push(connection);
            }
            
            for (const [date, connections] of dailyConnections) {
                report.push(`### ${date}\n`);
                
                connections.forEach((connection, index) => {
                    const status = connection.isError ? '❌ Lỗi' : '✅ Thành công';
                    report.push(`#### ${index + 1}. ${connection.time} - ${status}\n`);
                    report.push(`**Type:** ${connection.type}\n`);
                    report.push(`**Message:** ${connection.message}\n`);
                    if (connection.duration) {
                        report.push(`**Thời gian:** ${connection.duration} ${connection.durationUnit}\n`);
                    }
                    report.push('---\n');
                });
            }
        }
        
        // Khuyến nghị
        report.push('## 💡 Khuyến nghị tối ưu\n');
        
        if (dbStats.summary && dbStats.summary.successRate < 95) {
            report.push('### 🚨 Ưu tiên cao - Kết nối Database:');
            report.push(`- Tỷ lệ thành công kết nối DB thấp: ${dbStats.summary.successRate.toFixed(2)}%`);
            report.push('- Kiểm tra cấu hình database connection');
            report.push('- Xem xét connection pooling');
            report.push('- Kiểm tra network stability\n');
        }
        
        if (startupStats.summary && startupStats.summary.avgStartupsPerDay > 5) {
            report.push('### ⚠️ Ưu tiên trung bình - Khởi động Server:');
            report.push(`- Server khởi động quá nhiều lần/ngày: ${startupStats.summary.avgStartupsPerDay.toFixed(1)}`);
            report.push('- Kiểm tra stability của ứng dụng');
            report.push('- Xem xét process management');
            report.push('- Kiểm tra memory leaks\n');
        }
        
        report.push('### ✅ Điểm tốt:');
        if (dbStats.summary && dbStats.summary.successRate >= 95) {
            report.push('- Tỷ lệ kết nối database thành công cao');
        }
        if (startupStats.summary && startupStats.summary.avgStartupsPerDay <= 3) {
            report.push('- Server khởi động ổn định');
        }
        
        return report.join('\n');
    }

    /**
     * Lưu báo cáo
     */
    saveReport(report, filename = null) {
        if (!filename) {
            const timestamp = new Date().toISOString().split('T')[0];
            filename = `startup-db-analysis-${timestamp}.md`;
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
            console.log('🚀 Bắt đầu phân tích thời gian khởi động và kết nối database...\n');
            
            // Phân tích logs
            const logStats = this.analyzeAllAppLogs();
            
            if (logStats.totalProcessed === 0) {
                console.log('❌ Không tìm thấy dữ liệu app log!');
                return;
            }
            
            // Tính toán thống kê
            const startupStats = this.calculateStartupStats();
            const dbStats = this.calculateDatabaseStats();
            
            // Tạo báo cáo
            const report = this.generateStartupReport(startupStats, dbStats);
            
            // Lưu báo cáo
            const reportPath = this.saveReport(report);
            
            // In tóm tắt ra console
            console.log('\n' + '='.repeat(80));
            console.log('📊 TÓM TẮT PHÂN TÍCH KHỞI ĐỘNG & KẾT NỐI DB');
            console.log('='.repeat(80));
            console.log(`📁 Files đã phân tích: ${logStats.filesAnalyzed}`);
            console.log(`📝 Tổng dòng log: ${logStats.totalProcessed.toLocaleString()}`);
            console.log(`🚀 Thông tin khởi động: ${logStats.totalStartup.toLocaleString()}`);
            console.log(`🗄️  Thông tin database: ${logStats.totalDb.toLocaleString()}`);
            console.log(`📄 Báo cáo chi tiết: ${reportPath}`);
            
            if (startupStats.summary) {
                console.log(`\n🚀 Thống kê khởi động:`);
                console.log(`   • Số ngày: ${startupStats.summary.totalDays}`);
                console.log(`   • Tổng khởi động: ${startupStats.summary.totalStartups}`);
                console.log(`   • TB/ngày: ${startupStats.summary.avgStartupsPerDay.toFixed(1)}`);
            }
            
            if (dbStats.summary) {
                console.log(`\n🗄️  Thống kê database:`);
                console.log(`   • Tổng kết nối: ${dbStats.summary.totalConnections}`);
                console.log(`   • Thành công: ${dbStats.summary.totalSuccessful}`);
                console.log(`   • Thất bại: ${dbStats.summary.totalFailed}`);
                console.log(`   • Tỷ lệ thành công: ${dbStats.summary.successRate.toFixed(2)}%`);
            }
            
            console.log('\n✅ Hoàn thành phân tích!');
            
        } catch (error) {
            console.error('❌ Lỗi trong quá trình phân tích:', error);
        }
    }
}

// Chạy script nếu được gọi trực tiếp
if (require.main === module) {
    const analyzer = new StartupTimeAnalyzer();
    analyzer.run();
}

module.exports = StartupTimeAnalyzer;
