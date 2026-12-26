# Connect the forms to a Google Sheet

The newsletter and "Add your event" forms save to a private Google Sheet.
Until this is set up, visitors see "This form isn't open yet".

1. Create a new Google Sheet for Việt Well. Under **Share**, keep General access on **Restricted**.
2. Open **Extensions → Apps Script**. Replace the sample code with everything in `Code.gs`, then save.
3. Open **Project Settings → Script Properties**. Add `WEBHOOK_SECRET` with a long random password as its value.
4. Back in the editor, choose the `setup` function, click **Run** and approve access.
5. **Deploy → New deployment → Web app**. Execute as: **Me**. Who has access: **Anyone**. Copy the address ending in `/exec`.
6. In Google AI Studio, add two secrets:
   - `SHEETS_WEBHOOK_URL`: the `/exec` address
   - `SHEETS_WEBHOOK_SECRET`: the password from step 3
7. Publish again, then send one test from the live site and check the sheet.

Never put the password in the code. This repository is public.

The website only collects addresses. Sending the weekly email needs a separate email service, with an unsubscribe link in every email.
