const fs = require('fs');
const path = require('path');

/**
 * Script phân tích kiểm thử & lỗi - Tổng hợp pass rate và số lỗi theo bản build
 */

class TestErrorAnalyzer {
    constructor() {
        this.logsDir = path.join(__dirname, '..', 'logs');
        this.testData = new Map();
        this.errorData = new Map();
        this.buildData = new Map();
    }

    /**
     * Phân tích một file log
     */
    analyzeLogFile(filePath) {
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            const lines = content.split('\n').filter(line => line.trim());
            
            let processedLines = 0;
            let testLines = 0;
            let errorLines = 0;
            
            for (const line of lines) {
                processedLines++;
                
                // Tìm thông tin test
                if (this.isTestLine(line)) {
                    testLines++;
                    const testInfo = this.parseTestLine(line);
                    if (testInfo) {
                        this.processTestData(testInfo, path.basename(filePath));
                    }
                }
                
                // Tìm thông tin lỗi
                if (this.isErrorLine(line)) {
                    errorLines++;
                    const errorInfo = this.parseErrorLine(line);
                    if (errorInfo) {
                        this.processErrorData(errorInfo, path.basename(filePath));
                    }
                }
            }
            
            console.log(`✓ Đã xử lý file: ${path.basename(filePath)} - ${processedLines} dòng (${testLines} test, ${errorLines} error)`);
            return { processedLines, testLines, errorLines };
        } catch (error) {
            console.error(`Lỗi đọc file ${filePath}:`, error.message);
            return { processedLines: 0, testLines: 0, errorLines: 0 };
        }
    }

    /**
     * Kiểm tra xem dòng log có phải là thông tin test không
     */
    isTestLine(line) {
        const testKeywords = [
            'test',
            'testing',
            'spec',
            'describe',
            'it(',
            'expect',
            'assert',
            'pass',
            'fail',
            '✓',
            '✗',
            'PASS',
            'FAIL',
            'jest',
            'mocha',
            'cypress'
        ];
        
        return testKeywords.some(keyword => 
            line.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    /**
     * Kiểm tra xem dòng log có phải là thông tin lỗi không
     */
    isErrorLine(line) {
        const errorKeywords = [
            'error',
            'exception',
            'fatal',
            'critical',
            'failed',
            'failure',
            'crash',
            'stack trace',
            'uncaught',
            'unhandled'
        ];
        
        return errorKeywords.some(keyword => 
            line.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    /**
     * Parse thông tin test từ dòng log
     */
    parseTestLine(line) {
        try {
            // Trích xuất timestamp
            const timestampMatch = line.match(/\[(\d{2}:\d{2}:\d{2})\s+(\d{2}\/\d{2}\/\d{4})\]/);
            if (!timestampMatch) return null;
            
            const [, time, date] = timestampMatch;
            const timestamp = new Date(`${date} ${time}`);
            
            // Xác định loại test
            const testType = this.getTestType(line);
            const isPass = this.isTestPass(line);
            
            return {
                timestamp,
                time,
                date,
                message: line.trim(),
                type: testType,
                isPass,
                testName: this.extractTestName(line),
                duration: this.extractDuration(line)
            };
        } catch (error) {
            return null;
        }
    }

    /**
     * Parse thông tin lỗi từ dòng log
     */
    parseErrorLine(line) {
        try {
            // Trích xuất timestamp
            const timestampMatch = line.match(/\[(\d{2}:\d{2}:\d{2})\s+(\d{2}\/\d{2}\/\d{4})\]/);
            if (!timestampMatch) return null;
            
            const [, time, date] = timestampMatch;
            const timestamp = new Date(`${date} ${time}`);
            
            // Xác định loại lỗi
            const errorType = this.getErrorType(line);
            const severity = this.getErrorSeverity(line);
            
            return {
                timestamp,
                time,
                date,
                message: line.trim(),
                type: errorType,
                severity,
                errorCode: this.extractErrorCode(line),
                component: this.extractComponent(line)
            };
        } catch (error) {
            return null;
        }
    }

    /**
     * Xác định loại test
     */
    getTestType(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('unit')) return 'unit';
        if (lowerLine.includes('integration')) return 'integration';
        if (lowerLine.includes('e2e') || lowerLine.includes('end-to-end')) return 'e2e';
        if (lowerLine.includes('api')) return 'api';
        if (lowerLine.includes('ui')) return 'ui';
        if (lowerLine.includes('performance')) return 'performance';
        if (lowerLine.includes('security')) return 'security';
        
        return 'general';
    }

    /**
     * Kiểm tra test có pass không
     */
    isTestPass(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('pass') || lowerLine.includes('✓') || lowerLine.includes('success')) {
            return true;
        }
        if (lowerLine.includes('fail') || lowerLine.includes('✗') || lowerLine.includes('error')) {
            return false;
        }
        
        return null; // Không xác định được
    }

    /**
     * Xác định loại lỗi
     */
    getErrorType(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('database') || lowerLine.includes('mongodb')) return 'database';
        if (lowerLine.includes('network') || lowerLine.includes('connection')) return 'network';
        if (lowerLine.includes('memory') || lowerLine.includes('heap')) return 'memory';
        if (lowerLine.includes('timeout')) return 'timeout';
        if (lowerLine.includes('validation')) return 'validation';
        if (lowerLine.includes('authentication') || lowerLine.includes('auth')) return 'auth';
        if (lowerLine.includes('permission') || lowerLine.includes('access')) return 'permission';
        
        return 'general';
    }

    /**
     * Xác định mức độ nghiêm trọng của lỗi
     */
    getErrorSeverity(line) {
        const lowerLine = line.toLowerCase();
        
        if (lowerLine.includes('fatal') || lowerLine.includes('critical')) return 'critical';
        if (lowerLine.includes('error')) return 'error';
        if (lowerLine.includes('warning') || lowerLine.includes('warn')) return 'warning';
        if (lowerLine.includes('info')) return 'info';
        
        return 'error';
    }

    /**
     * Trích xuất tên test
     */
    extractTestName(line) {
        const patterns = [
            /test\s+['"]([^'"]+)['"]/i,
            /it\s*\(\s*['"]([^'"]+)['"]/i,
            /describe\s*\(\s*['"]([^'"]+)['"]/i,
            /✓\s+(.+)/,
            /✗\s+(.+)/
        ];
        
        for (const pattern of patterns) {
            const match = line.match(pattern);
            if (match) return match[1].trim();
        }
        
        return 'Unknown Test';
    }

    /**
     * Trích xuất thời gian thực thi
     */
    extractDuration(line) {
        const durationMatch = line.match(/(\d+(?:\.\d+)?)\s*(ms|s|seconds?)/i);
        if (durationMatch) {
            return {
                value: parseFloat(durationMatch[1]),
                unit: durationMatch[2]
            };
        }
        return null;
    }

    /**
     * Trích xuất mã lỗi
     */
    extractErrorCode(line) {
        const codeMatch = line.match(/error\s*[:\s]*(\d+)/i);
        if (codeMatch) return codeMatch[1];
        
        const httpMatch = line.match(/(\d{3})\s*error/i);
        if (httpMatch) return httpMatch[1];
        
        return null;
    }

    /**
     * Trích xuất component gây lỗi
     */
    extractComponent(line) {
        const componentPatterns = [
            /\[(\w+)\]/,
            /(\w+):\s*error/i,
            /in\s+(\w+)/i
        ];
        
        for (const pattern of componentPatterns) {
            const match = line.match(pattern);
            if (match) return match[1];
        }
        
        return 'Unknown';
    }

    /**
     * Xử lý dữ liệu test
     */
    processTestData(testInfo, fileName) {
        const buildKey = this.extractBuildFromFile(fileName);
        
        if (!this.testData.has(buildKey)) {
            this.testData.set(buildKey, {
                build: buildKey,
                tests: [],
                totalTests: 0,
                passedTests: 0,
                failedTests: 0,
                passRate: 0,
                testTypes: new Map(),
                avgDuration: 0
            });
        }
        
        const buildData = this.testData.get(buildKey);
        buildData.tests.push(testInfo);
        buildData.totalTests++;
        
        if (testInfo.isPass === true) {
            buildData.passedTests++;
        } else if (testInfo.isPass === false) {
            buildData.failedTests++;
        }
        
        // Cập nhật theo loại test
        const testType = testInfo.type;
        if (!buildData.testTypes.has(testType)) {
            buildData.testTypes.set(testType, { total: 0, passed: 0, failed: 0 });
        }
        
        const typeData = buildData.testTypes.get(testType);
        typeData.total++;
        if (testInfo.isPass === true) typeData.passed++;
        if (testInfo.isPass === false) typeData.failed++;
        
        // Tính pass rate
        buildData.passRate = buildData.totalTests > 0 ? 
            (buildData.passedTests / buildData.totalTests) * 100 : 0;
    }

    /**
     * Xử lý dữ liệu lỗi
     */
    processErrorData(errorInfo, fileName) {
        const buildKey = this.extractBuildFromFile(fileName);
        
        if (!this.errorData.has(buildKey)) {
            this.errorData.set(buildKey, {
                build: buildKey,
                errors: [],
                totalErrors: 0,
                errorTypes: new Map(),
                severityCounts: new Map(),
                components: new Map()
            });
        }
        
        const buildData = this.errorData.get(buildKey);
        buildData.errors.push(errorInfo);
        buildData.totalErrors++;
        
        // Cập nhật theo loại lỗi
        const errorType = errorInfo.type;
        if (!buildData.errorTypes.has(errorType)) {
            buildData.errorTypes.set(errorType, 0);
        }
        buildData.errorTypes.set(errorType, buildData.errorTypes.get(errorType) + 1);
        
        // Cập nhật theo mức độ nghiêm trọng
        const severity = errorInfo.severity;
        if (!buildData.severityCounts.has(severity)) {
            buildData.severityCounts.set(severity, 0);
        }
        buildData.severityCounts.set(severity, buildData.severityCounts.get(severity) + 1);
        
        // Cập nhật theo component
        const component = errorInfo.component;
        if (!buildData.components.has(component)) {
            buildData.components.set(component, 0);
        }
        buildData.components.set(component, buildData.components.get(component) + 1);
    }

    /**
     * Trích xuất thông tin build từ tên file
     */
    extractBuildFromFile(fileName) {
        // Thử trích xuất từ pattern ngày tháng
        const dateMatch = fileName.match(/(\d{4}-\d{2}-\d{2})/);
        if (dateMatch) {
            return `Build-${dateMatch[1]}`;
        }
        
        // Thử trích xuất từ pattern khác
        const buildMatch = fileName.match(/build[_-]?(\w+)/i);
        if (buildMatch) {
            return `Build-${buildMatch[1]}`;
        }
        
        // Fallback: sử dụng tên file
        return fileName.replace(/\.(log|txt)$/, '');
    }

    /**
     * Phân tích tất cả file log
     */
    analyzeAllLogs() {
        console.log('🔍 Bắt đầu phân tích kiểm thử & lỗi...\n');
        
        const files = fs.readdirSync(this.logsDir)
            .filter(file => file.endsWith('.log'))
            .sort();
        
        let totalProcessed = 0;
        let totalTests = 0;
        let totalErrors = 0;
        
        for (const file of files) {
            const filePath = path.join(this.logsDir, file);
            const result = this.analyzeLogFile(filePath);
            totalProcessed += result.processedLines;
            totalTests += result.testLines;
            totalErrors += result.errorLines;
        }
        
        console.log(`\n📊 Tổng kết: ${totalProcessed} dòng log từ ${files.length} files`);
        console.log(`🧪 Thông tin test: ${totalTests} dòng`);
        console.log(`❌ Thông tin lỗi: ${totalErrors} dòng\n`);
        
        return { totalProcessed, totalTests, totalErrors, filesAnalyzed: files.length };
    }

    /**
     * Tính toán thống kê tổng hợp
     */
    calculateSummaryStats() {
        const builds = new Set();
        
        // Thu thập tất cả builds
        for (const [build] of this.testData) builds.add(build);
        for (const [build] of this.errorData) builds.add(build);
        
        const summary = {
            totalBuilds: builds.size,
            builds: [],
            overallStats: {
                totalTests: 0,
                totalPassed: 0,
                totalFailed: 0,
                totalErrors: 0,
                overallPassRate: 0,
                avgErrorsPerBuild: 0
            }
        };
        
        // Tính toán cho từng build
        for (const build of builds) {
            const testData = this.testData.get(build) || {
                totalTests: 0, passedTests: 0, failedTests: 0, passRate: 0
            };
            const errorData = this.errorData.get(build) || { totalErrors: 0 };
            
            const buildSummary = {
                build,
                tests: testData,
                errors: errorData,
                quality: this.calculateQualityScore(testData.passRate, errorData.totalErrors)
            };
            
            summary.builds.push(buildSummary);
            
            // Cập nhật tổng thể
            summary.overallStats.totalTests += testData.totalTests;
            summary.overallStats.totalPassed += testData.passedTests;
            summary.overallStats.totalFailed += testData.failedTests;
            summary.overallStats.totalErrors += errorData.totalErrors;
        }
        
        // Tính tỷ lệ tổng thể
        if (summary.overallStats.totalTests > 0) {
            summary.overallStats.overallPassRate = 
                (summary.overallStats.totalPassed / summary.overallStats.totalTests) * 100;
        }
        
        summary.overallStats.avgErrorsPerBuild = 
            summary.overallStats.totalErrors / summary.totalBuilds;
        
        // Sắp xếp builds theo chất lượng
        summary.builds.sort((a, b) => b.quality - a.quality);
        
        return summary;
    }

    /**
     * Tính điểm chất lượng
     */
    calculateQualityScore(passRate, errorCount) {
        const passScore = passRate || 0;
        const errorPenalty = Math.min(errorCount * 5, 50); // Tối đa -50 điểm
        return Math.max(0, passScore - errorPenalty);
    }

    /**
     * Tạo báo cáo tổng hợp
     */
    generateTestErrorReport(summary) {
        const report = [];
        
        report.push('# 🧪 BÁO CÁO KIỂM THỬ & LỖI - TỔNG HỢP THEO BẢN BUILD\n');
        report.push(`**Thời gian tạo báo cáo:** ${new Date().toLocaleString('vi-VN')}\n`);
        
        // Tổng quan
        report.push('## 📈 Tổng quan\n');
        report.push(`- **Tổng số builds:** ${summary.totalBuilds}`);
        report.push(`- **Tổng số tests:** ${summary.overallStats.totalTests.toLocaleString()}`);
        report.push(`- **Tests thành công:** ${summary.overallStats.totalPassed.toLocaleString()}`);
        report.push(`- **Tests thất bại:** ${summary.overallStats.totalFailed.toLocaleString()}`);
        report.push(`- **Tỷ lệ pass tổng thể:** ${summary.overallStats.overallPassRate.toFixed(2)}%`);
        report.push(`- **Tổng số lỗi:** ${summary.overallStats.totalErrors.toLocaleString()}`);
        report.push(`- **Trung bình lỗi/build:** ${summary.overallStats.avgErrorsPerBuild.toFixed(1)}\n`);
        
        // Top builds theo chất lượng
        report.push('## 🏆 Top Builds theo điểm chất lượng\n');
        report.push('| Thứ hạng | Build | Pass Rate | Số lỗi | Điểm chất lượng | Đánh giá |');
        report.push('|----------|-------|-----------|--------|-----------------|----------|');
        
        summary.builds.slice(0, 10).forEach((build, index) => {
            const passRate = build.tests.passRate.toFixed(1);
            const errorCount = build.errors.totalErrors;
            const quality = build.quality.toFixed(1);
            const rating = this.getQualityRating(build.quality);
            
            report.push(`| ${index + 1} | ${build.build} | ${passRate}% | ${errorCount} | ${quality} | ${rating} |`);
        });
        report.push('');
        
        // Chi tiết từng build
        report.push('## 📋 Chi tiết từng Build\n');
        
        summary.builds.forEach((build, index) => {
            report.push(`### ${index + 1}. ${build.build}\n`);
            
            // Thống kê test
            report.push('#### 🧪 Thống kê Test\n');
            report.push(`- **Tổng tests:** ${build.tests.totalTests}`);
            report.push(`- **Thành công:** ${build.tests.passedTests}`);
            report.push(`- **Thất bại:** ${build.tests.failedTests}`);
            report.push(`- **Pass rate:** ${build.tests.passRate.toFixed(2)}%\n`);
            
            // Phân bố theo loại test
            if (build.tests.testTypes && build.tests.testTypes.size > 0) {
                report.push('**Phân bố theo loại test:**\n');
                for (const [type, data] of build.tests.testTypes) {
                    const typePassRate = data.total > 0 ? (data.passed / data.total) * 100 : 0;
                    report.push(`- ${type}: ${data.total} tests (${typePassRate.toFixed(1)}% pass)`);
                }
                report.push('');
            }
            
            // Thống kê lỗi
            report.push('#### ❌ Thống kê Lỗi\n');
            report.push(`- **Tổng lỗi:** ${build.errors.totalErrors}\n`);
            
            // Phân bố theo loại lỗi
            if (build.errors.errorTypes && build.errors.errorTypes.size > 0) {
                report.push('**Phân bố theo loại lỗi:**\n');
                for (const [type, count] of build.errors.errorTypes) {
                    report.push(`- ${type}: ${count} lỗi`);
                }
                report.push('');
            }
            
            // Phân bố theo mức độ nghiêm trọng
            if (build.errors.severityCounts && build.errors.severityCounts.size > 0) {
                report.push('**Phân bố theo mức độ nghiêm trọng:**\n');
                for (const [severity, count] of build.errors.severityCounts) {
                    const emoji = this.getSeverityEmoji(severity);
                    report.push(`- ${emoji} ${severity}: ${count} lỗi`);
                }
                report.push('');
            }
            
            // Đánh giá chất lượng
            report.push(`#### 🎯 Đánh giá chất lượng: ${this.getQualityRating(build.quality)}\n`);
            
            report.push('---\n');
        });
        
        // Khuyến nghị
        report.push('## 💡 Khuyến nghị cải thiện\n');
        
        const lowQualityBuilds = summary.builds.filter(b => b.quality < 70);
        if (lowQualityBuilds.length > 0) {
            report.push('### 🚨 Ưu tiên cao - Builds chất lượng thấp:');
            lowQualityBuilds.forEach(build => {
                report.push(`- **${build.build}:** Pass rate ${build.tests.passRate.toFixed(1)}%, ${build.errors.totalErrors} lỗi`);
            });
            report.push('- Cần review và fix các issues chính\n');
        }
        
        const highErrorBuilds = summary.builds.filter(b => b.errors.totalErrors > 10);
        if (highErrorBuilds.length > 0) {
            report.push('### ⚠️ Ưu tiên trung bình - Builds có nhiều lỗi:');
            highErrorBuilds.forEach(build => {
                report.push(`- **${build.build}:** ${build.errors.totalErrors} lỗi`);
            });
            report.push('- Cần cải thiện error handling và logging\n');
        }
        
        report.push('### ✅ Điểm tốt:');
        const goodBuilds = summary.builds.filter(b => b.quality >= 90);
        if (goodBuilds.length > 0) {
            report.push(`- Có ${goodBuilds.length} builds chất lượng cao (≥90 điểm)`);
        }
        if (summary.overallStats.overallPassRate >= 80) {
            report.push(`- Pass rate tổng thể tốt: ${summary.overallStats.overallPassRate.toFixed(1)}%`);
        }
        
        return report.join('\n');
    }

    /**
     * Lấy đánh giá chất lượng
     */
    getQualityRating(score) {
        if (score >= 95) return '🟢 Xuất sắc';
        if (score >= 85) return '🟢 Tốt';
        if (score >= 70) return '🟡 Trung bình';
        if (score >= 50) return '🟠 Cần cải thiện';
        return '🔴 Kém';
    }

    /**
     * Lấy emoji cho mức độ nghiêm trọng
     */
    getSeverityEmoji(severity) {
        switch (severity.toLowerCase()) {
            case 'critical': return '🔴';
            case 'error': return '🟠';
            case 'warning': return '🟡';
            case 'info': return '🔵';
            default: return '⚪';
        }
    }

    /**
     * Lưu báo cáo
     */
    saveReport(report, filename = null) {
        if (!filename) {
            const timestamp = new Date().toISOString().split('T')[0];
            filename = `test-error-summary-${timestamp}.md`;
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
            console.log('🚀 Bắt đầu phân tích kiểm thử & lỗi theo bản build...\n');
            
            // Phân tích logs
            const logStats = this.analyzeAllLogs();
            
            if (logStats.totalProcessed === 0) {
                console.log('❌ Không tìm thấy dữ liệu log!');
                return;
            }
            
            // Tính toán thống kê
            const summary = this.calculateSummaryStats();
            
            // Tạo báo cáo
            const report = this.generateTestErrorReport(summary);
            
            // Lưu báo cáo
            const reportPath = this.saveReport(report);
            
            // In tóm tắt ra console
            console.log('\n' + '='.repeat(80));
            console.log('📊 TÓM TẮT KIỂM THỬ & LỖI THEO BẢN BUILD');
            console.log('='.repeat(80));
            console.log(`📁 Files đã phân tích: ${logStats.filesAnalyzed}`);
            console.log(`📝 Tổng dòng log: ${logStats.totalProcessed.toLocaleString()}`);
            console.log(`🧪 Thông tin test: ${logStats.totalTests.toLocaleString()}`);
            console.log(`❌ Thông tin lỗi: ${logStats.totalErrors.toLocaleString()}`);
            console.log(`📄 Báo cáo chi tiết: ${reportPath}`);
            
            console.log(`\n📊 Thống kê tổng thể:`);
            console.log(`   • Tổng builds: ${summary.totalBuilds}`);
            console.log(`   • Tổng tests: ${summary.overallStats.totalTests.toLocaleString()}`);
            console.log(`   • Pass rate: ${summary.overallStats.overallPassRate.toFixed(2)}%`);
            console.log(`   • Tổng lỗi: ${summary.overallStats.totalErrors.toLocaleString()}`);
            console.log(`   • TB lỗi/build: ${summary.overallStats.avgErrorsPerBuild.toFixed(1)}`);
            
            // Top 3 builds
            if (summary.builds.length > 0) {
                console.log(`\n🏆 Top 3 builds:`);
                summary.builds.slice(0, 3).forEach((build, index) => {
                    console.log(`${index + 1}. ${build.build} - ${build.quality.toFixed(1)} điểm (${build.tests.passRate.toFixed(1)}% pass, ${build.errors.totalErrors} lỗi)`);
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
    const analyzer = new TestErrorAnalyzer();
    analyzer.run();
}

module.exports = TestErrorAnalyzer;
