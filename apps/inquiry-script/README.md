# Inquiry script

Receives inquiries from the website, adds each one to a Google Sheet and
emails the artist with any photos attached.

## Set up

Sign in to the Google account that should own the inquiries. Alerts are sent
from this account.

1. Create a blank Google Sheet and name it "Kuro Tattoo inquiries".
2. Open **Extensions > Apps Script**.
3. Replace everything in `Code.gs` with the contents of `Code.js`.
4. In **Project Settings**, turn on **Show "appsscript.json" manifest file in
   editor**. Replace that file's contents with `appsscript.json` from here.
5. In **Project Settings > Script Properties**, add:
   - `SECRET`: a long random value. To make one, run
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `ALERT_EMAIL`: where new inquiries should be sent.
6. In the editor, choose `setup` and click **Run**. Approve the access. Google
   warns that the app isn't verified because this is a private script, not a
   published app. Choose **Advanced**, then **Go to** the project.
7. Choose **Deploy > New deployment > Web app**. Set **Execute as** to **Me**
   and **Who has access** to **Anyone**. Copy the address ending in `/exec`.
8. Add these to the website's settings (`apps/web/.env.local` on a computer,
   Environment Variables on Vercel):
   - `INQUIRY_SCRIPT_URL`: the `/exec` address
   - `INQUIRY_SCRIPT_SECRET`: the same value as `SECRET`

## Test the script

In the Google editor, choose `testInquiry` and click **Run**. It adds a sample
inquiry to the Sheet, checks that every answer is in the right column and emails
the artist. Look for "Passed" in the execution log, check the email, then delete
the test row.

It runs the code saved in the editor, not the live version, and sends no photos.
After deploying, also send an inquiry with a photo from the website.

Each run counts towards the inquiry limits.

## Change the script

1. Edit `Code.js` here and run `pnpm test`.
2. Paste it into the Google editor and save.
3. Choose **Deploy > Manage deployments**, click the pencil, set **Version** to
   **New version** and click **Deploy**. The address stays the same.

Saving alone does not update the live script.

## Keep in mind

- Never share the Sheet publicly. It holds clients' personal details.
- Don't move, add or remove columns A to P. The script relies on their order.
- Only change the **Status** and **Notes** columns by hand.
- Photos are only in the emails. If **Alert** says "Email failed", ask the
  client to send their photos again.
- Limits are 5 inquiries an hour per visitor and 50 a day in total.
