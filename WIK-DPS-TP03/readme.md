# WIK-DPS-TP03 — Docker Compose & Load Balancing

### Objectif

Orchestrer l'API avec Docker Compose : 4 réplicas de l'API derrière un reverse-proxy nginx qui répartit les requêtes en load balancing. Seul nginx est exposé sur l'hôte.

### Structure

```
WIK-DPS-TP03/
├── src/index.ts          # API modifiée pour logger le hostname sur /ping
├── Dockerfile            # Image de l'API
├── nginx.conf            # Configuration nginx
└── docker-compose.yml    # Orchestration des services
```

### Services

- **`api`** — 4 réplicas de l'API, non exposés sur l'hôte
- **`nginx`** — reverse-proxy exposé sur le port `8080`, redirige vers les 4 réplicas

### Modification de l'API

Le handler `/ping` a été modifié pour logger le hostname du conteneur à chaque requête :

```ts
console.log(`[ping] hostname: ${os.hostname()}`);
```

### Lancer le projet

```bash
docker compose up --build
```

### Tester le load balancing

```bash
curl.exe http://localhost:8080/ping
curl.exe http://localhost:8080/ping
curl.exe http://localhost:8080/ping
curl.exe http://localhost:8080/ping
```

Dans les logs, on observe les requêtes réparties en round-robin sur les 4 conteneurs :

```
api-4  | [ping] hostname: c726484a3770
api-1  | [ping] hostname: 4fe976f43175
api-3  | [ping] hostname: aa694ebc8730
api-2  | [ping] hostname: 43dfac8f7ebd
```

### Configuration nginx

```nginx
events {}

http {
  resolver 127.0.0.11 valid=10s;

  server {
    listen 80;

    location / {
      proxy_pass http://api:8080;
    }
  }
}
```

`127.0.0.11` est le DNS interne de Docker, utilisé pour résoudre dynamiquement le service `api`.
