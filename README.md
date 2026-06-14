# Beauna Salary & Commission

Local first version of Beauna Salary & Commission.

## What you need

- Git, for version control and moving code between computers.
- A GitHub account and one empty GitHub repository.
- A modern browser such as Chrome, Edge, Firefox, or Safari.
- Optional: Node.js 20 LTS or newer, only needed if you want to run Firebase Hosting locally or deploy with Firebase CLI.

This project does not currently use npm packages or a build step. The app is plain HTML, CSS, and JavaScript with browser/CDN dependencies.

## First computer: put the app on GitHub

Install Git first if the `git` command is not available:

- Windows: install [Git for Windows](https://git-scm.com/download/win), then reopen PowerShell.
- macOS: install Git from [git-scm.com](https://git-scm.com/download/mac) or run `xcode-select --install`.

From this project folder:

```powershell
cd "C:\Users\PC\Documents\Beauna Salary"
git init
git add .
git commit -m "Initial Beauna Salary app"
git branch -M main
```

Create an empty repository on GitHub, then connect this folder to it. Replace `YOUR-USER` and `YOUR-REPO` with your GitHub username and repository name:

```powershell
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin main
```

After this, future uploads from this computer are:

```powershell
git status
git add .
git commit -m "Describe what changed"
git push
```

## New computer: download and run the app

Install Git on the new computer, then clone the repository:

```powershell
cd "$HOME\Documents"
git clone https://github.com/YOUR-USER/YOUR-REPO.git
cd "YOUR-REPO"
```

To get future updates on that computer:

```powershell
git pull
```

## Run the app locally

### Quick preview

Because this app is static, you can preview it with any simple local web server.

If Python is installed:

```powershell
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000
```

### Firebase Hosting local preview

Use this when you want Firebase's reserved `/__/firebase/...` scripts to load the same way they do after deployment.

Install Node.js 20 LTS or newer, then install the Firebase CLI:

```powershell
npm install -g firebase-tools
firebase login
firebase serve --only hosting
```

If `firebase serve` is unavailable in your Firebase CLI version, use:

```powershell
firebase emulators:start --only hosting
```

Open the local URL printed by Firebase, usually:

```text
http://127.0.0.1:5000
```

## Deploy with Firebase Hosting

If this is the first Firebase setup on a computer, connect the project:

```powershell
firebase login
firebase use --add
```

Choose the Firebase project you want, then deploy:

```powershell
firebase deploy
```

Important: `firestore.rules` and `storage.rules` currently allow public read and write access. Tighten those rules before using this with real staff or payroll data online.

## Working across multiple devices

Use this flow to avoid conflicts:

1. Before editing on any computer, run `git pull`.
2. Make your changes and test the app.
3. Commit your changes with a clear message.
4. Run `git push`.
5. On the next computer, run `git pull` before editing.

If Git says files changed on both computers, stop and read the conflict markers before committing. Keep the version you want, remove the markers, then run:

```powershell
git add .
git commit -m "Resolve merge conflict"
git push
```

## Demo logins

- Admin password: `admin123`
- Staff demo password: `1234`

Staff can only enter daily commission and view their own history. Admin can manage staff, product rules, attendance, payroll, settings, and backups.

Dashboard supports month and staff filters so admin can review each staff member's monthly totals.

## Included rules

- Currency display: US Dollars only.
- Staff can enter invoice amounts in USD or Khmer Riel. Khmer Riel invoices are converted to USD using the exchange rate in Settings before commission is calculated.
- Payroll period: calendar month selected in Settings.
- Normal service: invoice over `$10` gives `$0.50`.
- Laser service: `$30.00-$99.99` gives `$1`; `$100+` gives `$2`.
- Nurse service: `$2` per body part, limited by each full `$100` of invoice. Example: `$190` with 2 body parts gives `$2`; `$200` with 2 body parts gives `$4`.
- Product commission: default percentage, with optional fixed commission per product.
- Late: every 3 late days deducts 1 day salary.
- Absent with notice: deducts 1.5 days salary.
- Absent without notice: deducts 2 days salary.
- Weekend absent: deducts 3 days salary by default. Admin can override the weekend deduction days for approved notice/reason cases.
- Day off: 2 allowed days per month by default. After admin enters monthly attendance, unused eligible days add 1 day salary each.
- Salary/day is always base salary divided by 30 days.
- Payroll display is ordered as salary plus service commission plus product commission plus bonus, then deductions and loan balance.
- Previous loan remaining, advance salary, and product loan create the total staff loan.
- Loan return is the only loan amount deducted from this month's salary.
- Remaining loan carries forward to the next month, for example `$50` previous loan + `$100` advance + `$50` product loan - `$100` loan return = `$100` remaining loan.

## Backup and Google Drive sync

The app stores data in the browser and supports Excel export plus JSON import backup from the Backup screen.

Google Drive sync is available from the Backup screen after admin enters a Google OAuth Client ID in Settings.

Sync behavior:

- Main Google Drive folder name is customizable in Settings, default `Beauna Salary Backup`.
- A subfolder is created automatically for the selected payroll month, for example `June 2026`.
- Each month folder contains one subfolder per staff member.
- Each staff folder stores that staff member's monthly data JSON, Excel-readable report, and uploaded invoice photos.
- The month folder also stores one all-staff Excel-readable report.
- When staff uploads an invoice image during commission entry, the app compresses it near 150 KB while keeping it readable, saves the compressed image, and tries to auto-sync it to that staff's Google Drive month folder.

Export Data downloads an Excel-readable `.xls` report with formatted tables for payroll summary, commission entries, and attendance/loan details.

Google setup needed:

- Create a Google Cloud OAuth Client ID for a web application.
- Add the app URL, for example `http://127.0.0.1:4173`, as an authorized JavaScript origin.
- Enable Google Drive API for that Google Cloud project.
- Paste the OAuth Client ID into Settings.

## Reset staff data

Settings includes a reset tool for each staff member. It deletes that staff member's commission and attendance/payroll records while keeping the staff profile.
