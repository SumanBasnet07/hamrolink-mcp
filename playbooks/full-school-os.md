# Playbook: Run a School Website, Noticeboard & Admissions via HamroLink MCP

Manage school announcements, academic events, admission applications, and portal updates directly via **HamroLink MCP**.

---

## Step 1 — Launch School Website & Digital Noticeboard

```text
@HamroLink Build our school website:
1. List school templates with website.list_templates (category: "school").
2. Run website.preflight for "Sagarmatha Secondary School" (subdomain: "sagarmathaschool", phone: "01-4412345", email: "info@sagarmatha.edu.np", location: "Baneshwor, Kathmandu").
3. After confirmation and website.create, publish our Grade 10 notice using school.create_notice:
   - Title: "SEE Pre-Board & Terminal Exam Schedule 2083"
   - Summary: exam timetable starts next Sunday at 10:00 AM, admit cards available at the admin desk.
```

**Tools executed:** `website.list_templates`, `website.preflight`, `website.create`, `school.create_notice`

---

## Step 2 — Schedule School Calendar Events & Review Admissions

```text
@HamroLink Run weekly school admin tasks:
1. Schedule "Annual Science Exhibition & Parents Day" using school.create_event.
2. List the latest notices via school.list_notices to verify visibility.
3. Pull all new Grade 1–11 student admission applications via school.list_enrollments and summarize pending parent inquiries.
```

**Tools executed:** `school.create_event`, `school.list_notices`, `school.list_enrollments`, `school.application_submit`

---

## Quick Romanized Nepali Prompts

- **Bidyarthi suchana prakashit garna:**
  `Bholi Public Holiday bhayeko le school bida huncha bhanera urgent notice school.create_notice bata publish gara.`
- **Naya admission check garna:**
  `Yo hapta aayeko sabai Grade 11 science admission inquiries ko list dekhau.` *(calls `school.list_enrollments`)*
