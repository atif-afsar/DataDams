# Deploying DataDams to the Hostinger KVM2 server

The site is static HTML (prerendered for SEO) served by nginx, plus a tiny Node
service that emails contact-form leads to info@datadams.in.

## 1. Point the domain at the server (Hostinger hPanel → Domains → DNS)
| Type | Name | Value |
|------|------|-------|
| A    | @    | your KVM2 IP |
| A    | www  | your KVM2 IP |
Delete any other A/AAAA records for `@` and `www` (e.g. Hostinger parking). DNS can take up to a few hours.

## 2. One-time server setup (SSH in as root)
    scp -r deploy root@SERVER_IP:/root/datadams-deploy
    ssh root@SERVER_IP "bash /root/datadams-deploy/setup.sh yourdomain.com info@datadams.in"

## 3. Email sending for leads (to info@datadams.in)
Easiest: send from the info@datadams.in mailbox itself (Hostinger email: smtp.hostinger.com, port 465, the mailbox password).
Alternative: a Gmail account with 2-Step Verification on and an App Password (Google Account → Security → App passwords).
Then on the server:

       cp /var/www/datadams/server/.env.example /var/www/datadams/server/.env   # after first deploy
       nano /var/www/datadams/server/.env      # set SMTP_USER / SMTP_PASS (see comments in the file)
       systemctl restart datadams-lead

## 4. Deploy (from this folder, in Git Bash on your PC) — repeat for every update
    DOMAIN=yourdomain.com SERVER=root@SERVER_IP bash deploy/deploy.sh

## 5. After going live (SEO)
- Google Search Console → add the domain → submit `https://yourdomain.com/sitemap.xml`.
- Bing Webmaster Tools → import from Search Console.
- Create a Google Business Profile for "DataDams" with the website link.

## Useful checks
- Lead API health: `curl https://yourdomain.com/api/health`
- Lead service logs: `journalctl -u datadams-lead -f`
- Backup of every lead: `/var/www/datadams/server/leads.jsonl`
