---
name: auditpulse-compliance-gate
description: Pre-release compliance readiness verification for regulated industries (SOC 2, HIPAA, ISO 27001, FinTech PCI-DSS) powered by the AuditPulse Atlassian Forge MCP server (`rovo:mcp`). Use before merging a pull request, cutting a release, or promoting a Jira ticket to production.
---

# AuditPulse Compliance Gate Skill (Atlassian MCP Companion)

This skill connects any MCP-compatible AI coding agent (Claude Code, Cursor, Antigravity, Rovo Studio) to the **AuditPulse** remote Atlassian Forge MCP endpoint:

```text
https://mcp.atlassian.com/forge/82644b21-1b70-442d-816e-da4d5bb8ed02
```

## Available MCP Tools Exposed by AuditPulse (`rovo:mcp`)
1. `audit-issue-readiness(issueKey, framework?)` — Evaluates live Jira metadata, comments, linked issues, Confluence SOPs, and Teamwork Graph context against `SOC2`, `HIPAA`, `ISO27001`, or `PCIDSS`. Returns a `0–100` score, Ship Gate verdict (`READY_TO_SHIP`, `CONDITIONAL_REVIEW`, `RELEASE_BLOCKED`), and exact failing controls.
2. `create-remediation-subtask(issueKey, controlTitle, framework?)` — Automatically opens a structured compliance remediation subtask under the target Jira issue to close a missing control gap.
3. `seal-audit-snapshot(issueKey, framework?, attestationNote?)` — Seals the evaluated compliance state into Atlassian Forge KVS with a tamper-evident **SHA-256** digest for external auditors.

## Standard Pre-Release Agent Procedure
1. Ask or detect the Jira `issueKey` linked to the current branch/PR (e.g., `PAY-14`) and the target industry framework (`SOC2`, `HIPAA`, `ISO27001`, or `PCIDSS`).
2. Invoke `audit-issue-readiness`.
3. Present the score, Ship Gate verdict, linked Confluence/Teamwork Graph context signals, and every failing control with its remediation hint.
4. **If `RELEASE_BLOCKED` or `CONDITIONAL_REVIEW`:** Offer to call `create-remediation-subtask` for each failing `CRITICAL`/`HIGH` control and warn the developer before production merge.
5. **If `READY_TO_SHIP`:** Offer to call `seal-audit-snapshot` with the release tag / commit SHA in `attestationNote` and return the verified `snapshotId` and `sha256` hash to paste into the pull request or release notes.
