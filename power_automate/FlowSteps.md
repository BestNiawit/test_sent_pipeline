# Power Automate Flow Steps (OneDrive → Teams & Email)

1) **Trigger**: *When a file is created (OneDrive for Business)*
   - Folder: `/AutomationReports`

2) **Get file content** (OneDrive for Business)
   - Path: use dynamic content from trigger (e.g., **Identifier** or **Path**)

3) **Parse JSON**
   - Content: output of *Get file content*
   - Schema: copy from `ParseJsonSchema.json`

4) **Post message in a chat or channel** (Microsoft Teams)
   - Choose Team and Channel
   - Message example:
     ```
     🚀 Jenkins Build @{body('Parse_JSON')?['build_number']}
     Status: @{body('Parse_JSON')?['status']}
     Branch: @{body('Parse_JSON')?['branch']}
     Tag: @{body('Parse_JSON')?['tag']}
     Passed: @{body('Parse_JSON')?['passed']}
     Failed: @{body('Parse_JSON')?['failed']}
     Skipped: @{body('Parse_JSON')?['skipped']}
     🔗 View Report: @{body('Parse_JSON')?['report_url']}
     ```

   - If you prefer an Adaptive Card, use *Post adaptive card and wait for a response* (Teams) and paste `TeamsAdaptiveCard.json` (replace `${field}` with dynamic expressions).

5) **Send an email (V3)** (Office 365 Outlook)
   - To: your team mailing list
   - Subject: `Jenkins Build @{body('Parse_JSON')?['build_number']} - @{body('Parse_JSON')?['status']}`
   - Body: HTML summary + link to report
