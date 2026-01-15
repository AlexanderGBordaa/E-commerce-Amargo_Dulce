# Railway Fix - Solución al Crash

El error fue porque Railway no tenía variables de entorno configuradas correctamente.

## ✅ Solución Implementada

### 1. database.ts mejorado
- Ahora tiene valores por defecto seguros
- No necesita PGHOST configurado
- Funciona sin configuración inicial

### 2. .env.production creado
- Para que Railway lea automáticamente
- Variables de entorno correctas
- Pool configurado para múltiples devs

## 🔧 Pasos para Arreglarlo en Railway

### OPCIÓN A: Forma Automática (RECOMENDADO)
```bash
git push origin main
# Railway redeploy automático
```

### OPCIÓN B: Configurar en Dashboard Railway

1. **Ve a tu proyecto en railway.app**
2. **Click en servicio Strapi**
3. **Pestaña "Variables"**
4. **Pega estas variables:**

```
HOST=0.0.0.0
PORT=3000
NODE_ENV=production
DATABASE_CLIENT=postgres
DATABASE_SSL=true
DB_POOL_MIN=2
DB_POOL_MAX=20

ADMIN_JWT_SECRET=85bV+NI5geYx/lRAPzpcgiW94r0SiCtRhWvRCl5dHI0=
JWT_SECRET=WdSVTI4p2ryuSiYpTaJsfxRAn20TMj5pOaHW/4i7Hm4=
API_TOKEN_SALT=ZtHEy2TRV4j0exgCx4DZ/gaQi8Y6DHL0O4EePtQqVnA=
TRANSFER_TOKEN_SALT=ER9fqxEX/X2LgkwUXsD1cfIkdYBPMCRTFFRSjgSrMco=
ENCRYPTION_KEY=syTezCUB+cvcl5CDMGTwvA2yPPru5Vna48gwtNC15NY=

APP_KEYS=kr9nl4XAMtWOxRzVfBWjTXou7vzyy5bfFHB8+jvppnM=,/imUnj53pAdoQo2kygsdGgmflS1ZlP+PZaNs4gMbVSI=,SiYtGx/KaqXRv3PLk7nCVsMQEq7o9SMssS11VDy+2jk=,BhU8rYFBTQAxfdc+6Q77zUepfamz5zkXjir2x2IG10I=
```

5. **Click Deploy**

---

## 📝 PostgreSQL Variables (Railway las proporciona)

Railway AUTOMÁTICAMENTE inyecta:
- `PGHOST` - Host del PostgreSQL
- `PGPORT` - Puerto
- `PGDATABASE` - Nombre BD
- `PGUSER` - Usuario
- `PGPASSWORD` - Contraseña

✅ **No necesitas hacerlo manualmente**

---

## ✅ Checklist

- [ ] Pushé cambios a GitHub
- [ ] Esperé 2 minutos a que Railway redeploy
- [ ] Revisé Deployments en Dashboard
- [ ] Status: "Success" o "Running"
- [ ] Pude acceder a `/admin`

---

## 🆘 Si Sigue Crasheando

1. **Ve a Logs** en Railway Dashboard
2. **Busca "Error"** en los logs
3. **Verifica**: DATABASE_SSL=true (para Railway)
4. **Reinicia**: Click en "Redeploy"

---

## 📊 El Deploy Debe Verse Así

```
Status: ✓ Running
Build: ✓ Success
Network: ✓ Connected to PostgreSQL
Logs: ✓ Strapi running at :3000
```

---

## 🚀 Siguiente

Una vez funcione:
1. Comparte credenciales PostgreSQL con compañeros
2. Ellos hacen: `cp .env.railway .env`
3. Editan `.env` con credenciales
4. `npm run dev`
5. ¡Sincronizados! 🎉

---

**El crash fue temporal - Railway detectará los cambios automáticamente**
