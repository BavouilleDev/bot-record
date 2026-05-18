# bot-record

Bot Discord qui, dès qu'il est en ligne, rejoint un salon vocal et se met en sourdine (micro coupé + casque coupé côté bot).

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou plus récent
- Un compte Discord

## Configuration sur le Developer Portal

1. Ouvre [Discord Developer Portal](https://discord.com/developers/applications) → **New Application** → donne un nom (ex. `bot-record`).
2. Onglet **Bot** → **Add Bot** → confirme.
3. Sous **Privileged Gateway Intents** : pour ce bot, **aucun intent privilégié n'est requis** (Guilds suffit).
4. **Reset Token** → copie le token (tu ne le reverras qu'une fois). C'est la valeur `DISCORD_TOKEN`.
5. Onglet **OAuth2** → **URL Generator** :
   - **Scopes** : coche `bot`
   - **Bot Permissions** : coche au minimum **Connect** et **Speak** (le bot rejoint le vocal ; Speak évite certains refus côté API).
6. Copie l'URL générée en bas, ouvre-la dans le navigateur, choisis **ton serveur** où se trouve le salon `1155542730504679536`, autorise.

Le bot doit être membre du **même serveur** que le salon vocal, avec accès à ce salon (rôles / permissions du salon).

## Installation et lancement

```bash
npm install
cp .env.example .env
# Édite .env et colle DISCORD_TOKEN
npm start
```

## Variables d'environnement

| Variable | Obligatoire | Description |
|----------|-------------|-------------|
| `DISCORD_TOKEN` | Oui | Token du bot |
| `VOICE_CHANNEL_ID` | Non | ID du salon vocal (défaut : `1155542730504679536`) |

## PC local (maintenant)

Sur Windows, dans le dossier du projet :

```powershell
npm start
```

Ferme la fenêtre ou arrête le processus (`Ctrl+C`) → le bot se déconnecte. Pour un test, c’est suffisant.

**Important** : ne lance le bot qu’**à un seul endroit** (PC **ou** VPS). Deux instances avec le même token provoquent des déconnexions / comportements bizarres.

## VPS (quand tu migreras)

Le code est le même ; seul l’hébergement change. Sur un VPS Linux (Ubuntu/Debian) :

```bash
# Node 20 LTS (exemple Ubuntu)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git

# Copier le projet (git clone, scp, rsync…)
cd bot-record
npm install --omit=dev

# Créer .env sur le VPS (ne commit jamais le token)
nano .env   # DISCORD_TOKEN=… et optionnellement VOICE_CHANNEL_ID=…
```

Garder le bot allumé après déconnexion SSH avec **PM2** :

```bash
sudo npm install -g pm2
pm2 start index.js --name bot-record
pm2 save
pm2 startup   # suit les instructions affichées pour le redémarrage auto
```

Commandes utiles : `pm2 logs bot-record`, `pm2 restart bot-record`, `pm2 stop bot-record`.

Checklist migration :

1. Arrêter le bot sur le PC (`Ctrl+C` ou fermer le terminal).
2. Copier le projet + recréer `.env` sur le VPS (ou `scp` le fichier `.env` en SSH sécurisé).
3. `npm install` puis `pm2 start` sur le VPS.
4. Vérifier dans Discord qu’il est en ligne et dans le bon vocal.

## Dépannage

- **Salon introuvable** : vérifie que le bot est invité sur le bon serveur et que l'ID du salon est correct (clic droit sur le salon → Copier l'identifiant du salon, avec le mode développeur activé dans Discord).
- **Ne rejoint pas** : permissions du salon pour le rôle du bot (**Voir le salon**, **Se connecter**).
- **Bot qui clignote / se déconnecte** : deux instances tournent peut‑être en parallèle (PC + VPS).
