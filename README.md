# JobsWatch website

Next.js site. No database: job listings come from a Google Sheet.

## Run it on your computer

```powershell
npm install
```

```powershell
npm run dev
```

Then open http://localhost:3000

## Connect the jobs sheet (one time)

1. In Google Drive, create a new Google Sheet.
2. Choose **File > Import > Upload**, pick `jobs-template.csv`, and select "Replace spreadsheet".
3. Choose **File > Share > Publish to web**. Select the jobs tab and **Comma-separated values (.csv)**, then **Publish**.
4. Copy the link.
5. On your computer, copy `.env.example` to `.env.local` and paste the link after `JOBS_SHEET_CSV_URL=`. Restart `npm run dev`.
6. On Vercel, add the same name and link under **Settings > Environment Variables**, then redeploy.

Anyone with the published link can read the whole tab, including closed rows.
**Never put candidate details, private client names or fees in it.**

## Adding and closing jobs

| Column | What to type |
|---|---|
| Title | Job title (required) |
| Location | City or "Remote" |
| Type | Full-time, Contract, ... |
| Department | Sales, Finance, ... |
| Description | A few sentences. Alt+Enter starts a new line |
| Requirements | One per line (Alt+Enter) |
| Status | `Open` shows the job. Anything else hides it |

Keep the column names in row 1. Changes usually appear within about 10 minutes
(Google updates the published file, then the site checks it every 5 minutes).
Changing a title or location changes that job's web address.

## Where things are

| Path | Contains |
|---|---|
| `app/` | One folder per page |
| `components/` | Navbar, footer, job list, orbital art |
| `lib/site.ts` | Email, city, tagline, menu links |
| `lib/jobs.ts` | Reads the sheet |
| `app/globals.css` | Colours and shared styles |
| `public/` | Logos |

## Before going live

- Connect the real sheet (until then the site shows labelled sample jobs).
- Check every sentence on the pages is true for the business.
- Send and receive a test email with the business address.
