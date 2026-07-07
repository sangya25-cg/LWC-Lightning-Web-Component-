# 🌐 Salesforce Portfolio — Sangya Ojha

A Salesforce Lightning Web Component (LWC) that renders a personal portfolio card directly inside a Salesforce Account Record Page, pulling live data from a custom Apex controller.

---

![Portfolio Preview](portfolio.png)

---

## ✨ Features

- **Dynamic Portfolio Card** — Displays name, designation, industry, skills, about me, and contact links
- **Apex-Backed Data** — `PortfolioController.cls` fetches the Account record via a `@AuraEnabled(cacheable=true)` SOQL query
- **Hardcoded Fallback UI** — Beautiful hardcoded template with gradient hero header, skill badges, and clickable contact links
- **Record Page Ready** — Deploys to `lightning__RecordPage` and `lightning__HomePage`
- **Jest Tested** — Unit test scaffold included via `@salesforce/sfdx-lwc-jest`

---

## 🗂️ Project Structure

```
force-app/main/default/
├── classes/
│   └── PortfolioController.cls       # Apex: fetches Account with custom fields
└── lwc/
    └── portfolio/
        ├── portfolio.html             # UI template (hardcoded portfolio card)
        ├── portfolio.js               # Wire adapter + @api accountId
        ├── portfolio.js-meta.xml      # Targets: RecordPage + HomePage
        └── __tests__/
            └── portfolio.test.js      # Jest unit tests
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Platform | Salesforce Developer Edition |
| UI | Lightning Web Components (LWC) |
| Backend | Apex (`PortfolioController`) |
| Data | Custom Account fields (`About_Me__c`, `Skills__c`, `Designation__c`, `LinkedIn_URL__c`) |
| Testing | Jest + `@salesforce/sfdx-lwc-jest` |
| Tooling | Salesforce CLI, VS Code + Salesforce Extension Pack |

---

## 🚀 Setup & Deployment

### Prerequisites
- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) installed
- VS Code with [Salesforce Extension Pack](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/install.html)
- A Salesforce Developer Org with the custom Account fields created

### Deploy to Org

```bash
# Authenticate to your org
sf org login web

# Deploy the full project
sf project deploy start --source-dir force-app

# Open the org
sf org open
```

### Run Jest Tests

```bash
npm install
npm test
```

---

## 🔧 Custom Account Fields Required

| Field API Name | Type |
|---|---|
| `About_Me__c` | Long Text Area |
| `Skills__c` | Long Text Area |
| `Designation__c` | Text |
| `LinkedIn_URL__c` | URL |

---

## 👤 Author

**Sangya Ojha**
- 🌐 [portfolio-sangya.vercel.app](https://portfolio-sangya.vercel.app)
- 💼 [LinkedIn](https://www.linkedin.com/in/sangya-ojha-7a58a22a3)

