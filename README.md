## Getting Started

### Prerequisites

- Node.js 22
- pnpm

### Installation

1. Clone the repository

   ```bash
   git clone <repository-url>
   cd smart-cafe-api
   ```

2. Install dependencies

   ```bash
   pnpm install
   ```

3. Set up environment variables (optional)

   ```bash
    # Create .env
    DATABASE_URL=your-database-url
    JWT_SECRET=your-jwt-secret
    JWT_EXPIRES_IN=you-jwt-secret-expire-in-second
    PORT=you-port
    NEXT_PUBLIC_API_BASE_URL=your-backend-url-here
    NEXT_PUBLIC_FRONTEND_URL=your-frontend-url-here
   ```

4. Run the development server

   ```bash
   pnpm dev
   ```

5. Open [http://localhost:8000](http://localhost:3000) in your browser

### Build for Production

```bash
pnpm build
pnpm start
```
