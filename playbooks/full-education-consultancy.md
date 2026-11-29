# Playbook: Run a Full Education Consultancy via HamroLink MCP

Operate a study-abroad consultancy website and 6-stage student visa CRM (**Australia, Japan, Canada, UK, USA**) directly from **Claude Desktop**, **ChatGPT**, or **Cursor**.

---

## Step 1 — Launch Your Consultancy Website & Service Catalog

```text
@HamroLink Build my education consultancy site:
1. List consultancy templates with website.list_templates (category: "consultancy").
2. Run website.preflight for "Everest Global Education" (subdomain: "everestglobal", phone: "9841000001", email: "info@everestglobal.edu.np", location: "Bagbazar, Kathmandu").
3. After I confirm and website.create publishes the site, add our core services using consultancy.create_service:
   - "Australia Student Visa & SOP Guidance" (NPR 15,000)
   - "Japan April Intake Documentation & COE" (NPR 25,000)
   - "IELTS & PTE Preparation Batch" (NPR 8,000)
```

**Tools executed:** `website.list_templates`, `website.preflight`, `website.create`, `consultancy.create_service`

---

## Step 2 — Daily 6-Stage Pipeline & Lead Intake

```text
@HamroLink Add a new inquiry via consultancy.create_lead for "Sita Sharma" interested in Australia Masters with IELTS 7.0, then show our full pipeline counts across all 6 stages using consultancy.pipeline_overview and list active Australia applicants via consultancy.list_leads.
```

When a student completes counseling or lodges an application:

```text
@HamroLink Move Aarav Adhikari to the "coe_offer" stage using consultancy.update_lead_stage with counselor note "Monash University unconditional offer received", and list active packages via consultancy.list_services.
```

**Tools executed:** `consultancy.create_lead`, `consultancy.pipeline_overview`, `consultancy.list_leads`, `consultancy.update_lead_stage`, `consultancy.list_services`

---

## Step 3 — Missing Document Audit & Amazon SES Email Reminders

```text
@HamroLink Audit urgent missing paperwork:
1. Find all applicants with missing IELTS, Passport, or Financial docs due within 7 days using consultancy.urgent_documents.
2. Search past counseling notes for "Monash" or "gap letter" using consultancy.note_search.
3. Prepare reminder emails for applicants missing "IELTS / Passport" with consultancy.send_reminder (show me the confirmation preview first before I approve sending live via Amazon SES).
```

*(Remember: HamroLink sends reminders automatically via **Amazon SES email** after human confirmation; phone/WhatsApp handoffs use 1-click `wa.me` links rather than automated WhatsApp broadcasting.)*

**Tools executed:** `consultancy.urgent_documents`, `consultancy.note_search`, `consultancy.send_reminder`, `email.draft`, `email.send`

---

## Step 4 — Issue Consulting Fee 13% VAT Invoices

```text
@HamroLink Create a 13% IRD VAT digital invoice for student Aarav Adhikari (NPR 15,000 visa counseling fee) with Fonepay QR using invoice.create, and return both the email receipt option and the 1-click WhatsApp share URL.
```

**Tools executed:** `invoice.create`, `invoice.get_details`, `invoice.update_status`

---

## Quick Romanized Nepali Prompts

- **Pipeline summary herna:**
  `Australia ra Japan ko kati jana student kun stage ma chan dekhau.` *(calls `consultancy.pipeline_overview` / `consultancy.student_list`)*
- **Document baki bhayeka student khojna:**
  `Yo hafta deadline bhayeko IELTS wa Passport submit nagarne student ko list nikalera email reminder ready gara.`
