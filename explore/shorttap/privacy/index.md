---
layout: layouts/shorttap.njk
title: shorttap privacy policy
description: What shorttap stores on your device, what the ad SDK may collect, and how to delete your data.
---

# shorttap privacy policy

Effective 2026-12-27.

## 1. Who we are

shorttap is an Android app for fast search across apps, app shortcuts, settings pages and, optionally, contacts. The developer's contact details are in section 11.

## 2. Summary

- No account.
- No developer server.
- Contacts and the app list stay on the device and are never passed to ads or billing code.

## 3. Data on your device

shorttap stores the following in private no-backup storage on your device:

- Search index: names of apps, app shortcuts, captured shortcuts, Settings pages and contacts including display, phonetic and nickname names; contact starred flag; which chat apps a contact has (bits only, no numbers); contact lookup key.
- Usage history: per-item launch recency and frequency stamp.
- Chat counters: per contact and chat app, a decayed launch count.
- Query memory: first 12 characters of the normalized text typed before a launch, linked to the launched item; the full typed text is never stored.
- Captured shortcuts: label, launch link, icon, source app.
- Hidden items: identifiers of the apps, shortcuts, Settings pages and contacts you hide from search; for a contact, its lookup key.
- Settings state: ads snooze end time, onboarding completed flag, whether the ad consent form requires a privacy-options entry.
- Widget style: the colour, transparency, logo choice and search bar text you set for the widgets, and the names of the apps you choose for them.
- Premium entitlement: premium flag, SHA-256 hash of the purchase token, last verification time.

All of it stays on the device in no-backup storage, none is sent anywhere by shorttap, none is passed to ads or billing code.

Security: this data sits in the private storage of the app, which other apps cannot read. Network connections made by the app are encrypted in transit.

Retention: until you clear the app data or uninstall shorttap. There is no cloud backup and no device-transfer copy.

## 4. Contacts permission

The contacts permission is optional. shorttap asks for it only after a full-screen explanation that you can decline. It is used to find contacts by name and to open a chat in WhatsApp, Telegram, Signal, SMS or a call. Phone numbers are read only when you tap a chat button and are not stored.

If you decline, contact search is hidden and apps, shortcuts and settings work as before. You can turn contact search on or off at any time: open Settings with the gear icon next to the search field and use the Contacts row, or change the permission in the system app settings. Turning it off removes contact items and their usage history from the index on the next open. It also forgets which contacts you had hidden.

On Android 14 and later, work contact names may appear if your organization allows it. They can only be called or texted.

## 5. Ads

The free version can show one ad slot, served by Google AdMob. Where your region requires consent, shorttap shows the Google User Messaging Platform consent form and does not request ads before consent. The button "Hide ads for 4 hours" hides the ad for four hours.

The ad SDK may collect device identifiers such as the advertising ID, app interaction data and approximate location under its own terms. See the Google privacy policy at https://policies.google.com/privacy. You can reset your advertising ID in the system settings of your device. Where your region requires it, a Privacy options entry appears in shorttap Settings so you can change your ad consent. shorttap passes no contact or app-list data to the SDK.

## 6. Purchases

Premium is a one-time purchase through Google Play Billing. Premium: no ads, no ad tracking, custom widget styles and a golden logo. Google processes the payment and shorttap never sees payment details. shorttap stores a hash of the purchase token on the device. Google Play confirms Premium when the app starts, and Restore purchase in Settings checks it again.

## 7. What we do not collect

shorttap does not collect your location, files, photos, call log or accounts. The text you type is not sent off your device. The developer holds no data about you.

## 8. Children

shorttap is not directed to children.

## 9. Data deletion and rights

The developer holds no data about you, so there is nothing to delete on a server. To delete data stored on your device, clear the app data in system settings or uninstall shorttap. For questions about your rights, write to the address in section 11.

## 10. Changes

Changes to this policy are published at the same address with a new effective date.

## 11. Contact

Developer: Manda Putra

Email: [mandaputra@gmail.com](mailto:mandaputra@gmail.com)

Website: https://mandaputtra.id/explore/shorttap/
