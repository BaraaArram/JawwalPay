# Jawwal Wallet Manager

A Next.js application for managing Jawwal electronic wallets.

## Features

- **Authentication**: Secure login with NextAuth.js.
- **Dashboard**: Quick access to wallet management features.
- **Wallet Registration**: Register new wallets with validation.
- **Wallet Inquiry**: Check wallet status by ID.
- **Registrations Log**: View history of registered wallets.
- **Localization**: Arabic interface with RTL support.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- NextAuth.js
- React Hook Form + Zod
- Axios

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Setup Environment Variables**:
    Create a `.env.local` file in the root directory:
    ```env
    NEXTAUTH_URL=http://localhost:3000
    NEXTAUTH_SECRET=your-secret-key
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000).

## Login Credentials (Mock)

- **Username**: admin
- **Password**: admin

## Deployment

To deploy on Vercel:

1.  Push code to GitHub.
2.  Import project in Vercel.
3.  Set environment variables (e.g., `NEXTAUTH_SECRET`).
4.  Deploy.