# WIK-DPS-TP02 — Dockerisation de l'API

## Objectif

### Objectif

Créer deux images Docker pour l'API développée dans WIK-DPS-TP01.

### Image 1 — Single-stage (`Dockerfile`)

Une seule étape de build. Les layers sont ordonnés pour maximiser le cache Docker :
les dépendances sont installées avant de copier le code source, ainsi une modification
du code ne déclenche pas une réinstallation des dépendances.
Un utilisateur non-root `appuser` est créé pour lancer le serveur.

```bash
docker build -t image1 .
docker run --rm -p 8080:8080 image1
```

### Image 2 — Multi-stage (`Dockerfile.2`)

Deux étapes :

- **Stage `builder`** : installe les dépendances et compile le TypeScript
- **Stage final** : repart d'une image vierge et récupère uniquement le `build/` compilé

L'image finale ne contient ni les sources TypeScript, ni les `node_modules`, ni les outils de compilation. Elle est plus légère et plus sécurisée.

```bash
docker build -t image2 -f Dockerfile.2 .
docker run --rm -p 8080:8080 image2
```

### Test

Une fois le conteneur lancé :

```
GET http://localhost:8080/ping   → retourne les headers de la requête
GET http://localhost:8080/stats  → retourne requests, uptime, instanceId
```

### Taille des images

```bash
docker images
```

| Image | Taille |
|-------|--------|
| `image1` (single-stage) | 236MB |
| `image2` (multi-stage) | 193MB |

L'image multi-stage est **43MB plus légère** car elle ne contient pas les sources TypeScript, les `node_modules` ni les outils de compilation.

### Scan de vulnérabilités

Les deux images ont été scannées avec **Trivy** via Docker :

```bash
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy image image1
docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy image image2
```

**Résultats :**

- Alpine Linux (OS) → 0 vulnérabilité
- Code de l'application → 0 vulnérabilité
- Quelques vulnérabilités détectées dans les dépendances internes de `npm` (`minimatch`, `brace-expansion`, `cross-spawn`…).
