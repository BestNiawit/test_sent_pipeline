const fs = require("fs");
const path = require("path");

/**
 * Node → OneDrive Sync demo
 * Writes a fixed JSON report into a OneDrive-synced folder.
 * Edit ONE_DRIVE_FOLDER to match your machine if needed.
 */

// ======== EDIT THIS if your OneDrive path is different ========
const ONE_DRIVE_FOLDER = String.raw`C:\Users\nirawitte\OneDrive - CP ALL Group\AutomationReports`;
// Example macOS path (commented):
// const ONE_DRIVE_FOLDER = String.raw`/Users/yourname/Library/CloudStorage/OneDrive-CPALLGroup/AutomationReports`;
// =============================================================

const report = {
  build_number: "123",
  status: "SUCCESS",
  branch: "main",
  tag: "regression",
  report_url: "http://10.151.26.82:8080/job/QC-Store-Online/job/qam-register-allmember/356/robot/report/report.html",
  start_time: "2025-10-02 10:00:00",
  end_time: "2025-10-02 10:05:00",
  passed: 25,
  failed: 10,
  skipped: 2
};

const outDir = ONE_DRIVE_FOLDER;
const outPath = path.join(outDir, `build_summary_${report.build_number}.json`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(report, null, 2), "utf8");

console.log(`✅ Build report saved to OneDrive: ${outPath}`);
