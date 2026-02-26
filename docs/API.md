# AHO BIBERA API Documentation

## Authentication
- `POST /register` → create user account with Argon2 password hash.
- `POST /login` → validate credentials and emit email OTP challenge.
- `POST /verify-otp` → verify OTP and return JWT access/refresh token pair.
- `POST /setup-totp` → bootstrap optional TOTP for MFA.
- `POST /verify-totp` → validate TOTP code and issue rotated session tokens.
- `POST /refresh-token` → rotate refresh token and mint new access token.
- `POST /logout` → revoke refresh token.

### Example `/register`
```json
{ "email": "user@aho.com", "password": "Password123!" }
```

## Admin
- `POST /admin/login-bypass` (African Button trigger, no OTP/TOTP)
- `GET /admin/audit-logs`
- `GET /admin/dashboard`
- `POST /admin/moderate`

## Chat
- `POST /chat/send`
- `GET /chat/history`
- `POST /chat/moderate`

## Social Feed
- `GET /users/:id/profile`
- `POST /users/:id/profile`
- `GET /feed`
- `POST /feed`
- `POST /feed/:id/like`
- `POST /feed/:id/comment`
- `POST /follow`
- `POST /unfollow`

## Enterprise
- `GET /enterprise/dashboard`
- `POST /enterprise/add-user`
- `POST /enterprise/remove-user`
- `GET /enterprise/reports`
