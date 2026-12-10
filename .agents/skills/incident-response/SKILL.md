---
name: incident-response
description: Systematic troubleshooting playbooks for traffic drops, de-indexing, lead slumps, GBP flags, or broken forms.
---

# Incident Response Skill

Trigger when `EMERGENCY <problem>` is called or unexpected performance drops occur.

## Playbooks
1. **Traffic or Ranking Drop**:
   - Check Search Console Coverage & manual actions.
   - Verify recent Google Core Update dates against drop timeline.
   - Inspect recent git commits for accidental `noindex`, broken redirects, or canonical changes.
2. **Traffic Arriving but Zero Leads**:
   - Test `/contact-us` form submission live.
   - Verify phone `tel:` links and WhatsApp `https://wa.me/` links.
   - Audit mobile page load speed and form clarity.
3. **Google Business Profile Suspended or Flagged**:
   - Halt all automated or bulk edits immediately.
   - Collect official business registration, utility bills, and storefront signage photos.
   - Prepare clean appeal according to Google Business Profile guidelines.
4. **Always request human confirmation before taking external mitigation actions.**
