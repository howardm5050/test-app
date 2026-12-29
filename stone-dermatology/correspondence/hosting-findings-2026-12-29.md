# Current hosting of stonedermatology.com (checked 2026-12-29)

- Domain registrar: GoDaddy.com, LLC (IANA 146). Registered 2010-08-30, expires 2027-08-30, last changed 2026-11-14. Status: client transfer/update/delete/renew prohibited (normal GoDaddy locks).
- Nameservers: ns13/ns14.domaincontrol.com (GoDaddy DNS). So DNS is managed in the GoDaddy account, wherever the site itself is hosted.
- Web host: A record 69.16.226.34, reverse DNS host2.smartlinksolutions.com, inside Liquid Web's 69.16.192.0/18 block (AS32244). smartlinksolutions.com itself resolves to 69.16.226.49 in the same block.
  -> The site is on a shared server run by Smart Link Solutions (Wixom, MI web design / hosting / telecom firm), which rents from Liquid Web. Apache, WordPress 7.2, Divi theme, testimonial-rotator plugin. Smart Link advertises WordPress hosting bundled with email, backups, SSL; payment plans from $249.
- MX: none published. Email is not on the domain (office uses stone.derm@gmail.com), so a host move does not touch email.
- stonederm.com: NOT the practice's. Parked at HugeDomains (for sale), nameservers namebrightdns.com. Any reference to it should come off the new site.

## Implication for the proposal
- Hosting cost to the practice today is whatever Smart Link bills (likely a monthly WordPress hosting/maintenance plan). Static site on Netlify free tier (or Cloudflare Pages) costs $0; Netlify Forms free tier is 100 submissions/month, Pro is $19/mo if needed. Domain renewal stays at GoDaddy (~$20/yr) or transfers.
- Cutover = change A/CNAME records in GoDaddy DNS to Netlify, then cancel the Smart Link hosting plan once the new site is live and the old one is archived. Need: GoDaddy login (question 15 in the email to Dr. Stone), and whoever at Smart Link holds the WordPress admin, for a full export/backup first.
