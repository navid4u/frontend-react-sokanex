# Sokanex frontend

React/Vite frontend for Sokanex. It follows the supplied OpenAPI contract and can run entirely without a backend through a local Mock API.

## Run locally

```powershell
npm.cmd run dev
```

The default configuration is Mock mode, so no server is required. Use any non-empty password and one of these usernames to preview permission-based UI:

| Username | Preview role |
| --- | --- |
| `demo_user` | USER |
| `demo_trader` | TRADER |
| `demo_employee` | EMPLOYEE |
| `demo_admin` | ADMIN |
| `demo_super` | SUPER_ADMIN |

## Configuration

Copy `.env.example` to `.env.local` when you want to override defaults.

```env
VITE_USE_MOCK_API=true
VITE_API_BASE_URL=https://api.sokanex.com
```

When the Django API is ready, change only these values:

```env
VITE_USE_MOCK_API=false
VITE_API_BASE_URL=https://api.sokanex.com
```

The Axios client handles the Bearer token and one refresh retry. Page routes, API modules, mock payloads, pagination structure, roles, and the dashboard capabilities model are kept separate to make the later API connection straightforward.
