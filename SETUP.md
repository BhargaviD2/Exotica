# EXOTICA — connecting the Google Sheet

You do this once. It takes about 10 minutes. You can do it on a phone, but a computer is easier.

## What you get
- **Orders tab** in a Google Sheet: every order, with Status (Pending / Scheduled / Out for delivery / Delivered / Cancelled) and a Paid tick box.
- **Products tab**: a list of every product, with an **Available** tick box (ticked = shown in the shop) and **Extra names** (more words customers can search for, such as `methi, menthya`).
- **admin.html** on your phone: new orders, status changes, products on or off, and extra names. The Sheet itself is optional; you only open it if you want to.

## 1. Make the Sheet
1. Go to <https://sheets.google.com> and create a **Blank** spreadsheet.
2. Name it **Exotica Orders**.

## 2. Add the script
1. In the Sheet, open **Extensions → Apps Script**.
2. Delete what is in `Code.gs`, then paste in all of [`apps-script/Code.gs`](apps-script/Code.gs).
3. Click **Save** (💾).

## 3. Run setup once
1. At the top, pick **setup** in the function list, then click **Run**.
2. Google asks for permission. Click **Review permissions**, choose your account, then **Advanced → Go to (project) → Allow**. The script only touches this one Sheet.
3. Go back to the Sheet. The **Orders** and **Products** tabs are now there. Products fill in on their own the first time you open the admin page.

## 4. Set the admin password
1. In Apps Script, open **Project Settings** (⚙️ on the left).
2. Under **Script properties**, click **Add script property**:
   - Property: `ADMIN_PASSWORD`
   - Value: a password of your choice (at least 8 characters, not your Google password).
3. Click **Save script properties**.

To change it later, edit the value here. Every signed-in phone is then signed out.

## 5. Publish it as a web app
1. Click **Deploy → New deployment**.
2. Next to "Select type", click ⚙️ and choose **Web app**.
3. Fill in the settings:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*. Customers have to be able to send orders without a Google account. They can only *add* orders and read which products are available. Everything else needs your password.
4. Click **Deploy**, then copy the **Web app URL**. It ends in `/exec`.

## 6. Put the URL in `config.js`
Open `config.js` and paste the URL between the quotes:
```js
apiUrl:'https://script.google.com/macros/s/XXXXXXXX/exec',
```

## 7. Check it works
1. Open `admin.html` and sign in with your password. The product list loads, and the Products tab in the Sheet fills up.
2. Open `exotica.html` and place a test order. It shows up in the admin page within 30 seconds, and in the Orders tab.
3. Switch a product **off** in the admin page. It disappears from the shop the next time the shop page is opened or reloaded. It can take up to 1 minute.

## If you change `Code.gs` later
**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.** The URL stays the same.

Using **Deploy → New deployment** instead creates a *new* URL, which then has to go into `config.js`.

## Turning on "Add product" (one time, Dec 2026)
1. Open the Google Sheet → **Extensions → Apps Script**. Select all of `Code.gs`, delete it, and paste in the new `apps-script/Code.gs`. Save.
2. In the function list at the top choose **setup** → **Run**. Google asks for permission again, now including **Google Drive** (for product photos). Click **Allow**.
3. **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.** The URL stays the same.
4. Push the website files to Netlify as usual.

## Using the admin page on your phone
- Open `admin.html` in Chrome, then use **⋮ → Add to Home screen**. It then opens like an app.
- The page checks for orders when you open it, when you come back to it, and every 30 seconds while it is on screen.
- Turn on **Shop open** during shop hours. It keeps the screen on so you hear the beep for new orders.
- Phones stop web pages when the screen is off or the browser is in the background. While the screen is off, the **WhatsApp message** (added next) is what tells you about an order.

## Good to know
- The **Orders** and **Products** columns can be widened, sorted or filtered. Do **not** rename, reorder or delete the header row, and do not delete the hidden **Data** column.
- New columns are fine to add to the **right** of the existing ones.
- **Adding products:** use **Products → ＋ Add product** on the admin page (code, names, category, how it's sold, photo). It shows in the shop within a minute. No redeploy is needed. Photos are kept in the Google Drive folder **Exotica product photos**. Products added this way can be edited or deleted from the same page.
- Products can also be added in `catalog.js` (with the photo in `images/products/<code>.jpg`). That needs a redeploy of the site.
- Google's free limits are far above what a shop needs. About 20,000 web requests a day are allowed.
