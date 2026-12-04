# Activité Pratique N°5 : Sécurité des systèmes distribués (OAuth2, OIDC, Keycloak)


## Objectif

Mettre en place Keycloak comme serveur d'identité, puis comprendre comment il sécurise une architecture micro-services Spring / Angular.

| Notion | Rôle |
|---|---|
| OAuth2 | Protocole de délégation d'autorisation |
| OpenID Connect (OIDC) | Couche d'authentification au-dessus d'OAuth2 |
| Keycloak | Serveur d'identité et d'accès (utilisateurs, rôles, tokens) |
| JWT | Format de token signé : `header.payload.signature` |

---

## Partie 1 : Configuration de Keycloak

### 1. Démarrage de Keycloak 19

Après téléchargement et extraction (Java 11 ou 17) :

```bash
# Windows
bin\kc.bat start-dev

# Linux / macOS
bin/kc.sh start-dev
```

Keycloak est accessible sur `http://localhost:8080`.

### 2. Compte administrateur

Au premier accès, on crée le compte admin, puis on se connecte à la console d'administration.

![Interface de connexion Keycloak](assets/interface_login_keyclock.png)

### 3. Création d'un Realm

Un realm est un espace isolé qui contient ses propres utilisateurs, rôles et clients.

![Création du realm](assets/creation_realm.png)

### 4. Création du client

Le client représente l'application à sécuriser.

![Création du client](assets/creation-client.png)

### 5. Création des utilisateurs

Les utilisateurs sont créés dans le realm, et leur mot de passe est défini dans l'onglet **Credentials**.

![Utilisateur créé](assets/user1-created.png)

### 6. Création des rôles

Les **Realm roles** définissent les droits communs à tout le realm.

![Création des rôles](assets/Creation-realm-roles.png)

### 7. Affectation des rôles

Chaque utilisateur reçoit ses rôles depuis l'onglet **Role mapping**.

![Affectation d'un rôle](assets/assign-role-to-user.png)

### 8. Test de l'authentification avec Postman

**Endpoint** (remplacer `<realm>`) :

```
POST http://localhost:8080/realms/<realm>/protocol/openid-connect/token
Content-Type: application/x-www-form-urlencoded
```

**Authentification par mot de passe :**

| Clé | Valeur |
|---|---|
| grant_type | password |
| client_id | `<client_id>` |
| username | `<username>` |
| password | `<password>` |

![Test d'authentification avec Postman](assets/postman-auth-password.png)

La réponse contient un **Access Token** (accès aux ressources, durée courte) et un **Refresh Token** (renouvellement de l'Access Token, durée plus longue).

---

PART2:

spring security par defaut page login 
![img_1.png](img_1.png)

list produit apres sec config (disable spring sec and csrf)
![img.png](img.png)

angular product fonctionne
![img_2.png](img_2.png)

angular customer fonctionne
![img_3.png](img_3.png)

access keycloak from postman with the grant type pasword user1
![img_4.png](img_4.png)

dans clients activer client authentication, services account roles afin d affixher credentials interface keycloak
![img_6.png](img_6.png)

secret client via test postman
![img_7.png](img_7.png)

acces list products avec bearer token from postman
![img_8.png](img_8.png)

see the authority of user 2 through postman api/auth user2 token through the realm
![img_9.png](img_9.png)