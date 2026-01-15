# Guía Rápida: Conectar a Railway (Para Compañeros)

## 1️⃣ Recibe las credenciales del Líder del Proyecto

Tu compañero debe enviarte (por mensaje seguro, NO email):
- `PGHOST`
- `PGPORT`
- `PGDATABASE`
- `PGUSER`
- `PGPASSWORD`

---

## 2️⃣ Clona el Repositorio

```bash
git clone <link-del-repo>
cd next-js-strapi-app/backend/backend-strapi-ecommerce
```

---

## 3️⃣ Crea tu archivo `.env`

Opción A: Copia el template
```bash
cp .env.railway .env
```

Opción B: Crea manualmente
```bash
# En PowerShell
type .env.railway > .env

# En bash/git bash
cat .env.railway > .env
```

---

## 4️⃣ Edita el `.env` con tus credenciales

Abre `.env` en tu editor y reemplaza:

```env
PGHOST=<reemplaza-aqui>
PGPORT=5432
PGDATABASE=<reemplaza-aqui>
PGUSER=<reemplaza-aqui>
PGPASSWORD=<reemplaza-aqui>
DATABASE_SSL=true

# Las demás variables quedan igual
NODE_ENV=production
ADMIN_JWT_SECRET=85bV+NI5geYx/lRAPzpcgiW94r0SiCtRhWvRCl5dHI0=
JWT_SECRET=WdSVTI4p2ryuSiYpTaJsfxRAn20TMj5pOaHW/4i7Hm4=
API_TOKEN_SALT=ZtHEy2TRV4j0exgCx4DZ/gaQi8Y6DHL0O4EePtQqVnA=
TRANSFER_TOKEN_SALT=ER9fqxEX/X2LgkwUXsD1cfIkdYBPMCRTFFRSjgSrMco=
ENCRYPTION_KEY=syTezCUB+cvcl5CDMGTwvA2yPPru5Vna48gwtNC15NY=
APP_KEYS=kr9nl4XAMtWOxRzVfBWjTXou7vzyy5bfFHB8+jvppnM=,/imUnj53pAdoQo2kygsdGgmflS1ZlP+PZaNs4gMbVSI=,SiYtGx/KaqXRv3PLk7nCVsMQEq7o9SMssS11VDy+2jk=,BhU8rYFBTQAxfdc+6Q77zUepfamz5zkXjir2x2IG10I=
```

---

## 5️⃣ Instala las dependencias

```bash
npm install
```

---

## 6️⃣ Inicia Strapi

```bash
npm run dev
```

Deberías ver:
```
✔ Strapi is running at: http://localhost:1337
```

---

## 7️⃣ Accede al Admin Panel

- URL: `http://localhost:1337/admin`
- Crea tu usuario de administrador

---

## 8️⃣ ¡Ya estás sincronizado!

- ✅ Ves los datos de tus compañeros en tiempo real
- ✅ Cambios que haces se ven en sus instancias
- ✅ Pool de conexiones soporta múltiples accesos simultáneos

---

## 🔄 Comandos Útiles

```bash
# Iniciar desarrollo
npm run dev

# Ver si estás conectado
# Abre http://localhost:1337/admin
# Si ves datos, ¡está funcionando!

# Ver logs
npm run dev -- --debug

# Hacer build para testing
npm run build
```

---

## ⚠️ Si algo no funciona

### "Connection refused"
```bash
# Verifica credenciales en .env
# Verifica DATABASE_SSL=true
# Verifica que PGHOST es accesible desde tu red
```

### "Cannot authenticate"
```bash
# Reinicia el servidor
# Ctrl+C en la terminal
# npm run dev (nuevamente)
```

### "No veo datos de otros desarrolladores"
```bash
# Recarga la página
# Ctrl+F5 (hard refresh)
# Reinicia tu servidor Strapi
```

---

## 📋 Checklist

- [ ] Cloné el repositorio
- [ ] Copié `.env.railway` a `.env`
- [ ] Reemplacé credenciales de Railway
- [ ] Ejecuté `npm install`
- [ ] Ejecuté `npm run dev`
- [ ] Pude crear mi usuario en el admin
- [ ] Veo datos compartidos con compañeros

---

## 🆘 ¿Necesitas Ayuda?

1. Pregunta al líder del proyecto
2. Revisa el archivo [RAILWAY_TEAM_SETUP.md](../../RAILWAY_TEAM_SETUP.md)
3. Verifica que PGHOST/PGPASSWORD/PGUSER/PGDATABASE son correctos

---

**¡Bienvenido al equipo! 🚀**
