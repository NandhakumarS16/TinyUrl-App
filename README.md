# 🔗 Tiny URL — Full Stack Application

A full-stack URL shortener built with **ASP.NET Core 10 Minimal API** (backend) and **Angular 20** (frontend), using **SQL Server** for persistent storage and **Clean Architecture**.

---

## 📁 Project Structure

```
tiny-url-app/
├── tinyurl-backend/       → ASP.NET Core 10 (Visual Studio)
└── tinyurl-frontend/      → Angular 20 (VS Code)
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular 20 |
| Backend | ASP.NET Core 10 Minimal API |
| ORM | Entity Framework Core (Code-First) |
| Database | SQL Server / LocalDB |
| Architecture | Clean Architecture |
| API Docs | Swagger UI |

---

## 🗂️ Backend Folder Structure

```
TinyUrl.sln
│
├── TinyUrl.Domain
│   └── Entities
│       └── TinyUrlEntity.cs
│
├── TinyUrl.Application
│   ├── DTOs
│   │   └── TinyUrlDtos.cs
│   ├── Interfaces
│   │   ├── Repositories
│   │   │   └── ITinyUrlRepository.cs
│   │   └── Services
│   │       └── ITinyUrlService.cs
│   └── Common
│       └── ApiResponse.cs
│
├── TinyUrl.Infrastructure
│   ├── Data
│   │   ├── AppDbContext.cs
│   │   └── Configurations
│   │       └── TinyUrlConfiguration.cs
│   ├── Repositories
│   │   └── TinyUrlRepository.cs
│   └── Services
│       └── TinyUrlService.cs
│
└── TinyUrl.API
    ├── Constants
    │   └── ApiRoutes.cs
    ├── Endpoints
    │   └── TinyUrlEndpoints.cs
    ├── Handlers
    │   └── TinyUrlHandlers.cs
    ├── appsettings.json
    └── Program.cs
```

---

## 🗂️ Frontend Folder Structure

```
tinyurl-frontend/
├── angular.json
├── package.json
├── tsconfig.json
├── tsconfig.app.json
└── src/
    ├── main.ts
    ├── index.html
    ├── styles.css
    ├── environments/
    │   └── environment.ts        ← apiBaseUrl: https://localhost:7237
    └── app/
        ├── app.component.ts
        ├── app.component.html
        ├── app.component.css
        ├── app.config.ts
        ├── app.routes.ts
        ├── models/
        │   └── tiny-url.model.ts
        ├── services/
        │   └── tiny-url.service.ts
        └── components/
            ├── url-form/         ← Input + Private toggle + Generate
            ├── url-list/         ← Search + public URL list
            └── url-item/         ← Short URL, clicks, Copy, Delete
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Download |
|---|---|
| .NET 10 SDK | https://dotnet.microsoft.com/download/dotnet/10.0 |
| Visual Studio 2022 | https://visualstudio.microsoft.com/ |
| Node.js (v18+) | https://nodejs.org/ |
| Angular CLI | `npm install -g @angular/cli` |
| SQL Server / LocalDB | Included with Visual Studio |

---

### Backend Setup (Visual Studio)

**1. Open the solution**
```
Open tinyurl-backend/TinyUrl.sln in Visual Studio 2022
Set TinyUrl.API as the Startup Project
```

**2. Install NuGet Packages**

Open Tools → NuGet Package Manager → Package Manager Console

Select project `TinyUrl.Infrastructure`:
```powershell
Install-Package Microsoft.EntityFrameworkCore.SqlServer -Version 10.0.7
Install-Package Microsoft.EntityFrameworkCore.Tools -Version 10.0.7
```

Select project `TinyUrl.API`:
```powershell
Install-Package Microsoft.AspNetCore.OpenApi -Version 10.0.7
Install-Package Swashbuckle.AspNetCore -Version 10.1.7
```

**3. Configure Connection String**

Edit `TinyUrl.API/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=TinyUrlDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```

> For a full SQL Server instance, replace `(localdb)\\mssqllocaldb` with your server name.

**4. Run Migrations**

In Package Manager Console (Default Project = `TinyUrl.API`):
```powershell
Add-Migration InitialCreate -Project TinyUrl.Infrastructure -StartupProject TinyUrl.API
Update-Database -Project TinyUrl.Infrastructure -StartupProject TinyUrl.API
```

**5. Run the backend**
```
Press F5 in Visual Studio
```
- API: `https://localhost:7237`
- Swagger UI: `https://localhost:7237/swagger`

---

### Frontend Setup (VS Code)

**1. Open the folder**
```
Open tinyurl-frontend/ in VS Code
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure API URL**

Edit `src/environments/environment.ts`:
```ts
export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7237'
};
```

**4. Run the frontend**
```bash
ng serve
```
- App runs at: `http://localhost:4200`

> Make sure the backend is running before starting the frontend.

---

## 🌐 API Endpoints

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/add` | Create a new short URL |
| `GET` | `/api/public?search=` | List all public URLs |
| `GET` | `/{code}` | Redirect to original URL (increments clicks) |
| `PUT` | `/api/update/{code}` | Update a URL |
| `DELETE` | `/api/delete/{code}` | Delete a URL by short code |
| `DELETE` | `/api/delete-all` | Delete all URLs |

### Sample Request — Create Short URL

```http
POST https://localhost:7237/api/add
Content-Type: application/json

{
  "url": "https://www.google.com",
  "isPrivate": false
}
```

### Sample Response

```json
{
  "success": true,
  "message": "Short URL created.",
  "data": {
    "id": 1,
    "originalUrl": "https://www.google.com",
    "shortCode": "aB3dEf",
    "shortUrl": "https://localhost:7237/aB3dEf",
    "isPrivate": false,
    "clicks": 0,
    "createdAt": "2025-01-01T10:00:00Z"
  }
}
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Submit a URL to generate a short link | ✅ |
| Mark a URL as Private | ✅ |
| List all public short URLs | ✅ |
| Show total click count per URL | ✅ |
| Real-time search with debounce | ✅ |
| Copy short URL to clipboard | ✅ |
| Delete individual URLs | ✅ |
| Redirect short code to original URL | ✅ |
| 6-character random short code generator | ✅ |
| Swagger UI for API testing | ✅ |

---

## 🧪 Test URLs

| URL | Purpose |
|---|---|
| `https://www.google.com` | Basic generate + redirect test |
| `https://www.github.com` | Click count test |
| `https://www.amazon.com` | Search test |
| `https://www.facebook.com` | Private URL test (should NOT appear in list) |
| `https://www.youtube.com` | Copy to clipboard test |
| `https://www.twitter.com` | Delete test |

---
