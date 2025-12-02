# 🔗 Instrucciones para Conectar Frontend y Backend

## 📋 Resumen

Este proyecto está compuesto por dos partes:
- **Frontend (Angular)**: Se ejecuta en `http://localhost:4201`
- **Backend (Node.js/Express)**: Se ejecuta en `http://localhost:3000`

El frontend está configurado para conectarse automáticamente al backend mediante un proxy.

## 🚀 Inicio Rápido

### Opción 1: Iniciar proyectos por separado (Recomendado)

#### Terminal 1 - Backend
```bash
cd ApiNews
npm install  # Solo la primera vez
npm start
```

El backend estará disponible en: `http://localhost:3000`

#### Terminal 2 - Frontend
```bash
# Desde la raíz del proyecto
npm install  # Solo la primera vez
npm start
```

El frontend estará disponible en: `http://localhost:4201`

### Opción 2: Usar scripts de npm

```bash
# Terminal 1 - Backend
npm run start:backend

# Terminal 2 - Frontend
npm run start:frontend
```

## ✅ Verificación de Conexión

1. **Backend funcionando**: Abre `http://localhost:3000` en tu navegador. Deberías ver un mensaje JSON de bienvenida.

2. **Frontend funcionando**: Abre `http://localhost:4201` en tu navegador. Deberías ver la página de noticias.

3. **Conexión verificada**: Si ves las noticias cargándose en el frontend, la conexión está funcionando correctamente.

## 🔧 Configuración

### Proxy Configuration
El archivo `proxy.conf.json` está configurado para redirigir todas las peticiones `/api/*` al backend:

```json
{
  "/api": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

### Puertos
- **Frontend**: Puerto `4201` (configurado en `angular.json`)
- **Backend**: Puerto `3000` (configurado en `ApiNews/config.js`)

## 🐛 Solución de Problemas

### El frontend no puede conectar con el backend

1. **Verifica que el backend esté corriendo**:
   ```bash
   # En la carpeta ApiNews
   npm start
   ```

2. **Verifica el puerto del backend**:
   - Debe estar en `http://localhost:3000`
   - Revisa `ApiNews/config.js` para confirmar el puerto

3. **Verifica la configuración del proxy**:
   - El archivo `proxy.conf.json` debe apuntar a `http://localhost:3000`

4. **Revisa la consola del navegador**:
   - Abre las herramientas de desarrollador (F12)
   - Ve a la pestaña "Network" o "Red"
   - Busca errores en las peticiones a `/api/*`

### El backend no inicia

1. **Verifica que MySQL esté corriendo** (si usas XAMPP):
   - Abre el panel de control de XAMPP
   - Asegúrate de que MySQL esté iniciado

2. **Verifica las credenciales de la base de datos**:
   - Revisa `ApiNews/config.js` o el archivo `.env`

3. **Instala las dependencias**:
   ```bash
   cd ApiNews
   npm install
   ```

### El frontend muestra errores

1. **Instala las dependencias**:
   ```bash
   npm install
   ```

2. **Limpia la caché y reinstala**:
   ```bash
   rm -rf node_modules
   npm install
   ```

## 📝 Notas Importantes

- **Siempre inicia el backend primero** antes de iniciar el frontend
- El backend debe estar corriendo en el puerto 3000 para que el proxy funcione
- Si cambias el puerto del backend, actualiza `proxy.conf.json`
- El frontend usa el puerto 4201 (no el 4200 por defecto)

## 🎯 Estructura de Navegación

Una vez que ambos proyectos estén corriendo, podrás acceder a:

- **Página principal (Noticias)**: `http://localhost:4201/`
- **Login**: `http://localhost:4201/login`
- **Registro**: `http://localhost:4201/register`
- **API Backend**: `http://localhost:3000/api`
- **Documentación Swagger**: `http://localhost:3000/api/docs`

