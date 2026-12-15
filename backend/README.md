# QuizMaster Express service

This folder is an independent Express service. It is not part of the shipped TanStack Start app and does not connect to MySQL.

## Run locally

```sh
cd backend
npm install
PORT=4000 npm run dev
```

The server defaults to port `4000`, so setting `PORT` is optional. No local secret file is needed to run the scaffold. The health endpoint is `GET /api/health`. Quiz, account, question, attempt, result, and leaderboard endpoints return an explicit `503` not-configured response; they do not return sample records or write data.

Before enabling those endpoints, configure authentication, validate and authorize every write, and connect only after the MySQL schema is supplied and reviewed. Do not put credentials in source control.