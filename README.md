# KLB Hotel
 
The Android app and web interface share one React project. The website uses / for the app and /admin for the administrator panel. Run npm ci with Node 22 and npm run dev for development. Run npm test for local tests, npm run build for the website and npm run preview for a local preview. A static host should serve index.html at /admin too. The supplied KLB-Website.zip contains that extra entry.

The Android project uses Capacitor, JDK 17, Android SDK 36 and Gradle 8.14.3. Run npm run apk on Windows. The debug APK is for testing. For Play, run gradlew.bat :app:bundleRelease in android and sign the release AAB using jarsigner with the private upload key stored outside this repository. Never commit upload keys or passwords. The public policy and deletion pages are /privacy.html and /delete-account.html. Monitor the support mailbox and process verified deletion requests.

## Accounts

The initial development manager login is in .env.admin.local on this computer. Keep this file private. Sign in at /admin. Guests register from the app. As an admin, open People in the app or website and select Create staff account. Choose Staff or Driver, enter the name, a unique Indian mobile number, an optional email and a password of at least 10 characters. Share the password privately. The staff member can sign in to the app with either linked identifier and the same password. People → Edit login lets an admin link a number or email to an existing account. Use live mode for credentials. Demo profiles are local only. Drivers go online from Deliveries. Staff can assign online drivers. Ready deliveries without a driver are offered to online drivers.

Catalog allows editing prices, room inventory, capacity and availability. Check all sample rooms, rates and menu prices before accepting real bookings. Rooms are booked by type, with a 30-night maximum and India time. Order totals are in rupees. Staff record receipts manually. Printing uses the browser print dialog. Reports cover all records.

## Convex

The build connects to the supplied tangible-sheep-706 development deployment. The new klbAuth and klbHotel modules use separate klb-prefixed tables. Existing HTTP routes and tables are independent. Do not use both inventories for the same physical rooms without synchronizing them. The earlier deployed modules were preserved from the authenticated configuration export. .env.legacy.local and .env.before.local are private local backups. Keep these out of published directories.

Use the project-local Node 22 CLI with authorized Convex credentials. Deploy from the combined project only. Publishing the earlier backend folder on its own could remove the new functions. The internal klbHotel:seed mutation inserts missing reference dishes and optionally sample rooms. It has already run. Never put a deployment key in the frontend.

The local demo uses browser storage and is isolated from Convex. Tap Exit demo below the header or Exit demo in the account menu to return to live sign-in. The demo cart clears on exit. Sample records stay on this device until you select Reset sample data. Only fictional information should be used in demo mode.

## Images

Logo supplied by the owner. Food artwork and menu came from the reference website. Illustrative hotel images are from [Unsplash](https://images.unsplash.com/photo-1611892440504-42a792e24d32), [room 2](https://images.unsplash.com/photo-1618773928121-c32242e63f39), [room 3](https://images.unsplash.com/photo-1566665797739-1674de7a421a) and [hotel exterior](https://images.unsplash.com/photo-1566073771259-6a8506099945). Replace them with property photography before launch.
# klb-hotel-mangment-app
