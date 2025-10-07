# Node → OneDrive → Power Automate starter

This starter demonstrates how to write a JSON build report from Node.js directly into a OneDrive-synced folder so it is uploaded to OneDrive (cloud) automatically, and then have Power Automate react to the new file to post into Teams and send an email.

## Files
- `run-tests.js` — writes a fixed JSON (mock) to your OneDrive synced folder.
- `Jenkinsfile` — runs the Node script on your Jenkins agent (Windows/Linux/macOS).
- `power_automate/ParseJsonSchema.json` — the schema to paste into **Parse JSON** in your flow.
- `power_automate/TeamsAdaptiveCard.json` — optional card payload if you prefer posting an Adaptive Card.
- `power_automate/FlowSteps.md` — step-by-step instructions to create the flow by hand.

## OneDrive local path
Edit the `ONE_DRIVE_FOLDER` constant inside `run-tests.js` to match your machine. Example paths:
- Windows: `C:\Users\<you>\OneDrive - CP ALL Group\AutomationReports`
- macOS (OneDrive new storage): `/Users/<you>/Library/CloudStorage/OneDrive-CPALLGroup/AutomationReports`

## Run locally
```bash
node run-tests.js
```
A file like `build_summary_123.json` will appear in your OneDrive folder and sync to the cloud.

## Run in Jenkins
1. Place these files in your repo.
2. Ensure your Jenkins agent is the same machine (or has access) where OneDrive client is signed-in and syncing.
3. Create a Pipeline job pointing to the repo.
4. Run the job — the JSON lands in the OneDrive-synced folder.

## Power Automate (manual build)
Trigger: **When a file is created (OneDrive for Business)**, folder: `/AutomationReports`  
Actions:
1) **Get file content** (by path = dynamic content from trigger)  
2) **Parse JSON** — paste schema from `power_automate/ParseJsonSchema.json`  
3) **Post message in a chat or channel** (Teams) — compose your message or use the Adaptive Card JSON.  
4) **Send an email (V3)** — send summary with a link to `report_url`.

---
Security friendly: no HTTP/webhooks, no Graph API — just local OneDrive sync.
