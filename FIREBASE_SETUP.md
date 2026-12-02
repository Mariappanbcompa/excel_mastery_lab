# Firebase, App Check, Admin & Certificate Setup Guide

## 1. Create Firebase Project & Web App
1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Add a **Web App** and copy its configuration into `.env` (copied from `.env.example`).

## 2. Enable Firebase Authentication
1. In **Authentication → Sign-in method**:
   - Enable **Email/Password**.
   - Enable **Google** (leave domain restrictions empty so students and parents can use personal Google accounts).
2. In **Authentication → Templates**, review the Email Address Verification and Password Reset templates.

## 3. Enable Cloud Firestore & Deploy Security Rules
1. Create a **Cloud Firestore** database in production mode.
2. Install Firebase CLI (`npm install -g firebase-tools`), log in (`firebase login`), and deploy rules & indexes:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```

## 4. Configure Firebase App Check (reCAPTCHA Enterprise)
1. In Google Cloud Console, enable the **reCAPTCHA Enterprise API** for your project and create a **Score-based (or Checkbox) Web Site Key** for your domains (`localhost` and your production domain).
2. Set `VITE_RECAPTCHA_ENTERPRISE_SITE_KEY` in `.env`.
3. In **Firebase Console → App Check → Apps**, register your Web App with **reCAPTCHA Enterprise**.
4. During local development (`VITE_APPCHECK_DEBUG_TOKEN=true`), open the browser console, copy the printed App Check debug token, and add it under **App Check → Apps → Manage debug tokens**.
5. Monitor App Check verification metrics in Firebase Console before turning on **Enforce** for Firestore and Cloud Functions in production.

## 5. Secure First-Admin Setup
Because `firestore.rules` blocks all client writes to `admins/{uid}` (`allow write: if false`), no user can grant themselves administrator privileges:
1. Have your administrator sign up or create their account in **Firebase Console → Authentication → Users** and copy their **User UID**.
2. In **Firebase Console → Firestore Database**, create a document in collection `admins` with:
   - **Document ID**: `<ADMIN_UID>`
   - **Fields**:
     - `uid` (string): `<ADMIN_UID>`
     - `email` (string): `<admin-email>`
     - `role` (string): `"super_admin"`
     - `createdAt` (timestamp): current time
3. Sign in with that account and navigate to `/admin`.

## 6. Deploy Cloud Functions for Tamper-Proof Certificates
> **Plan Requirement**: Cloud Functions require the Firebase **Blaze (Pay-as-you-go)** plan.
1. Install function dependencies:
   ```bash
   cd functions && npm install && cd ..
   ```
2. Deploy functions:
   ```bash
   firebase deploy --only functions
   ```
3. Deployed callable functions:
   - `issueCertificate`: Validates Active account status, non-expired course assignment, and all required `stageCompletions` in Firestore before generating a unique `certificateId` in `certificates/{certificateId}`.
   - `revokeCertificate`: Verifies `admins/{uid}` and marks a certificate `Revoked` with a reason.

## 7. Local Development & Testing
```bash
npm install
npm test
npm run dev
```
