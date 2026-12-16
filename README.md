# n8n Academy

A responsive, interactive n8n learning portal built with HTML5, CSS3, JavaScript, and Bootstrap 5.

## Features

- Learner dashboard and structured learning roadmap
- Searchable, filterable Node Explorer
- Detailed node learning pages
- Hands-on workflow library and step-by-step tutorials
- Learning topic library
- Dark mode and responsive mobile navigation
- Admin content management for nodes, workflows, and topics
- Published/draft content controls
- Browser-based persistent content storage with `localStorage`

## Run locally

From the project folder, start a local static server:

```powers
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Admin demo login

- Email: `admin@n8n.academy`
- Password: `admin123`

Admin changes are stored in the browser. The current implementation is a frontend prototype; production use should add server-side authentication and a PostgreSQL/MySQL database.

## Change the admin password

1. Log in with the initial credentials.
2. Open **Admin Panel**.
3. Select **Change password**.
4. Enter the current password, new password, and confirmation.

The custom password is stored in browser local storage. This frontend prototype is suitable for demonstration, but production deployment requires server-side authentication and secure password hashing.