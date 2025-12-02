# 🔍 Verificación Rápida de Conexión

## ⚠️ Error: "Error al cargar noticias"

Este error significa que el **frontend no puede conectarse al backend**.

## ✅ Solución Rápida

### Paso 1: Verificar que el Backend esté Corriendo

Abre una terminal y ejecuta:

```bash
cd ApiNews
npm start
```

**Deberías ver:**
```
✅ Se ha establecido conexión con la base de datos con éxito
✅ Tablas sincronizadas correctamente
🚀 API de Noticias - Servidor iniciado
📡 Puerto: 3000
🌐 URL: http://localhost:3000
```

### Paso 2: Verificar que el Backend Responda

Abre tu navegador y ve a: `http://localhost:3000`

**Deberías ver un JSON como:**
```json
{
  "success": true,
  "message": "🗞️ API de Noticias - Servidor activo",
  "version": "1.0.0",
  ...
}
```

### Paso 3: Verificar el Frontend

Si el backend está corriendo, recarga la página del frontend en: `http://localhost:4201`

## 🐛 Si el Backend No Inicia

### Error: "No se pudo establecer conexión con la base de datos"

1. **Verifica que XAMPP MySQL esté corriendo:**
   - Abre XAMPP Control Panel
   - Asegúrate de que MySQL esté en verde/activo
   - Puerto debe ser **3306**

2. **Verifica el archivo `.env` en `ApiNews`:**
   ```env
   DB_HOST=127.0.0.1
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=db_news
   DB_PORT=3306
   ```

### Error: "Puerto 3000 ya está en uso"

1. **Encuentra el proceso que usa el puerto:**
   ```bash
   netstat -ano | findstr :3000
   ```

2. **Mata el proceso:**
   ```bash
   taskkill /PID [número_del_PID] /F
   ```

3. **Vuelve a iniciar el backend**

## 📝 Checklist de Verificación

- [ ] XAMPP MySQL está corriendo (puerto 3306)
- [ ] Backend está corriendo (`npm start` en ApiNews)
- [ ] Backend responde en `http://localhost:3000`
- [ ] Frontend está corriendo (`npm start` en la raíz)
- [ ] Frontend está en `http://localhost:4201`
- [ ] Proxy está configurado en `proxy.conf.json`

## 💡 Tip

Mantén **dos terminales abiertas**:
- **Terminal 1**: Backend (`cd ApiNews && npm start`)
- **Terminal 2**: Frontend (`npm start`)

¡Con esto deberías poder resolver el error!








