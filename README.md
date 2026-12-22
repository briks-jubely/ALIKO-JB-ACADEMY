# ALIKO-JB Academy

Standalone Academy project: a learning platform for automotive engineering courses.
It was separated from the vehicle operations system (`ALIKO-JB` / `ALIKO-JB-AUTOMOTIVE`
repository) so the Academy can be developed and deployed on its own.

## What is inside

- **Academy catalogue** - published courses with cover, price, duration, description and files
- **Course detail** - outcomes, modules, lessons, prerequisites, assessment, downloadable files
- **My Learning** - the courses a signed-in user has joined
- **Administration** - course editor (create, edit, publish, mark free, delete, upload files),
  user list and role changes (`admin` / `user`)
- **Account** - email/password sign up, sign in, profile, in-app notifications
- **ALIKO AI** placeholder page (integration still to be built)

## Stack

React 19 + Vite 7 + Firebase 12 (Auth, Cloud Firestore, Cloud Storage).

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production bundle in dist/
```

## Firebase setup for this project

The app currently points at the original shared Firebase project in `src/lib/firebase.js`
and `.firebaserc` (`aliko-jb-academy`). For a fully independent Academy:

1. Create a dedicated Firebase project in the Firebase console and enable **Authentication**
   (Email/Password), **Cloud Firestore** and **Cloud Storage**.
2. Put the web app config into `src/lib/firebase.js` and the project id into `.firebaserc`.
3. Enable CORS on the Storage bucket with:
   `gsutil cors set storage.cors.json gs://<bucket-name>`
4. Deploy rules and hosting (the GitHub Actions workflow does this automatically when the
   repository secrets `FIREBASE_SERVICE_ACCOUNT` and `FIREBASE_PROJECT_ID` are set):

```bash
firebase deploy --only hosting,firestore:rules,firestore:indexes,storage --project <project-id>
```

### Firestore data model

| Collection | Purpose |
| --- | --- |
| `users/{uid}` | profile: `name`, `email`, `role` (`admin` / `user`), `academyAccess`, `createdAt` |
| `users/{uid}/notifications/{id}` | in-app notifications (`title`, `message`, `kind`, `read`, `createdAt`) |
| `courses/{id}` | course content, `published`, `price`, `files[]` metadata |
| `enrollments/{id}` | `userId`, `courseId`, `progress` (0-100), `enrolledAt`, `lastAccessedAt` |

Storage: `courses/{courseId}/{fileName}` holds uploaded course files (max 50 MB each).

## Deployment (GitHub Actions)

`.github/workflows/firebase-hosting-merge.yml` builds the app and deploys on every push to `main`.
Configure these repository settings first (Settings -> Secrets and variables -> Actions):

- Variable `ALIKO_ACADEMY_DEPLOY` = `true`
- Variable `ALIKO_ACADEMY_PROJECT_ID` = target Firebase project id
- Secret `FIREBASE_SERVICE_ACCOUNT` = JSON key of a service account with Firebase Hosting admin,
  Firebase Rules admin and Cloud Datastore index admin roles

Until they exist, only the build check runs. Pull requests are built by
`firebase-hosting-pull-request.yml` and receive a preview channel when the same settings exist.
