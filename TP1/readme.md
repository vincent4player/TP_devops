# TP_DEVOPS — Ping API

Serveur HTTP minimaliste en TypeScript exposant un endpoint `/ping`.

---

## Prérequis

- [Node.js](https://nodejs.org/) v18 ou supérieur
- npm

---

## Installation

```bash
git clone https://github.com/vincent4player/TP_devops.git
cd TP_devops/TP1
npm install
```

---

## Compilation

```bash
npx tsc
```

---

## Lancement

```bash
node build/index.js
```

Port par défaut : `3000`

---

## Utilisation

### `GET /ping`

Retourne les headers de la requête au format JSON.

```bash
# Linux / macOS
curl http://localhost:3000/ping

# Windows (PowerShell)
curl.exe http://localhost:3000/ping
```

Réponse `200 OK` :

```json
{
  "headers": {
    "host": "localhost:3000",
    "user-agent": "curl/8.19.0",
    "accept": "*/*"
  }
}
```

### `GET /stats`

Retourne les statistiques du serveur au format JSON.

```bash
# Linux / macOS
curl http://localhost:3000/stats

# Windows (PowerShell)
curl.exe http://localhost:3000/stats
```

Réponse `200 OK` :

```json
{
  "requests": 4,
  "uptime": 29,
  "instanceId": "vincent"
}
```

- `requests` : nombre total de requêtes reçues depuis le démarrage
- `uptime` : temps écoulé depuis le démarrage (en secondes)
- `instanceId` : valeur de la variable d'environnement `INSTANCE_ID`, ou le hostname par défaut

### Toute autre route

Retourne `404 Not Found` avec un corps vide.

```bash
# Linux / macOS
curl http://localhost:3000/test

# Windows (PowerShell)
curl.exe http://localhost:3000/test
```

---

## Structure du projet

```
TP_devops/
└── TP1/
    ├── src/
    │   └── index.ts      # Code source
    ├── build/            # JS compilé (généré par npx tsc)
    ├── package.json
    ├── tsconfig.json
    └── readme.md
```

---

## Dépendances

Aucune dépendance runtime. Uniquement des dépendances de développement :

| Package | Rôle |
|---|---|
| `typescript` | Compilateur TypeScript |
| `@types/node` | Types Node.js pour TypeScript |
