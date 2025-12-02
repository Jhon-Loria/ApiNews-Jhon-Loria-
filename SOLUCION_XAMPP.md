# 🔧 Solución: Error de Conexión con XAMPP MySQL

## ❓ ¿Por qué necesitas XAMPP?

El backend de esta aplicación usa **MySQL** como base de datos, y está configurado para trabajar con **XAMPP**. Si XAMPP no está corriendo o MySQL no está activo, el backend no podrá conectarse a la base de datos y fallará al cargar las noticias.

## ✅ Pasos para Solucionar el Error

### 1. Verificar que XAMPP esté Instalado

Si no tienes XAMPP instalado:
- Descárgalo desde: https://www.apachefriends.org/
- Instálalo en tu sistema

### 2. Iniciar XAMPP y Activar MySQL

1. **Abre el Panel de Control de XAMPP**
   - Busca "XAMPP Control Panel" en el menú de inicio
   - O navega a la carpeta donde instalaste XAMPP

2. **Inicia el servicio MySQL**
   - En el panel de control, busca la fila de **MySQL**
   - Haz clic en el botón **"Start"** (o "Iniciar")
   - Deberías ver que el botón se vuelve verde y aparece "Running" (o "En ejecución")

   ![XAMPP Panel]
   - MySQL debe estar en verde/activo
   - El puerto debe mostrar **3306**

### 3. Verificar la Configuración de la Base de Datos

El backend está configurado con estas credenciales por defecto:
- **Host**: `localhost` o `127.0.0.1`
- **Puerto**: `3306`
- **Usuario**: `root`
- **Contraseña**: (vacía por defecto, o la que configuraste en XAMPP)
- **Base de datos**: `db_news` (se crea automáticamente)

Si tu MySQL tiene contraseña, necesitas configurarla:

**Opción A: Crear archivo `.env` en la carpeta `ApiNews`**

Crea un archivo llamado `.env` en la carpeta `ApiNews` con este contenido:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_aqui
DB_NAME=db_news
DB_PORT=3306
PORT=3000
```

**Opción B: Modificar `ApiNews/config.js`**

Si prefieres, puedes editar directamente el archivo `ApiNews/config.js` y cambiar la contraseña en la línea 6.

### 4. Iniciar el Backend

Una vez que MySQL esté corriendo en XAMPP:

```bash
cd ApiNews
npm start
```

**Si todo está bien, deberías ver:**
```
✅ Se ha establecido conexión con la base de datos con éxito
✅ Tablas sincronizadas correctamente
🚀 API de Noticias - Servidor iniciado
📡 Puerto: 3000
```

**Si hay un error de conexión, verás:**
```
❌ No se pudo establecer conexión con la base de datos: ...
```

### 5. Verificar que el Backend Funcione

Abre tu navegador y ve a: `http://localhost:3000`

Deberías ver un mensaje JSON de bienvenida. Si ves esto, el backend está funcionando correctamente.

### 6. Iniciar el Frontend

En otra terminal:

```bash
npm start
```

Ahora el frontend debería poder conectarse al backend y cargar las noticias correctamente.

## 🐛 Problemas Comunes

### Error: "No se pudo establecer conexión con la base de datos"

**Causas posibles:**
1. ❌ MySQL no está iniciado en XAMPP
   - **Solución**: Inicia MySQL desde el panel de control de XAMPP

2. ❌ Puerto 3306 está ocupado por otro servicio
   - **Solución**: Detén otros servicios MySQL que puedan estar corriendo

3. ❌ Contraseña incorrecta
   - **Solución**: Verifica la contraseña en el archivo `.env` o `config.js`

4. ❌ XAMPP no está instalado
   - **Solución**: Instala XAMPP desde https://www.apachefriends.org/

### Error: "Access denied for user 'root'@'localhost'"

**Causa**: La contraseña de MySQL no coincide con la configurada en el código.

**Solución**: 
1. Verifica la contraseña en XAMPP/phpMyAdmin
2. Actualiza el archivo `.env` o `config.js` con la contraseña correcta

### El backend inicia pero no hay datos

**Causa**: La base de datos está vacía o no se ejecutó el seeding.

**Solución**: El backend debería poblar automáticamente la base de datos al iniciar. Si no hay datos:
1. Detén el backend (Ctrl+C)
2. Vuelve a iniciarlo: `npm start`
3. El seeding debería ejecutarse automáticamente

## 📝 Resumen Rápido

1. ✅ Abre XAMPP Control Panel
2. ✅ Inicia MySQL (botón "Start")
3. ✅ Verifica que MySQL esté en verde/activo
4. ✅ Inicia el backend: `cd ApiNews && npm start`
5. ✅ Verifica que veas "✅ Se ha establecido conexión con la base de datos"
6. ✅ Inicia el frontend: `npm start`
7. ✅ Abre `http://localhost:4201` en tu navegador

## 💡 Tip

Si siempre trabajas con este proyecto, puedes configurar XAMPP para que inicie MySQL automáticamente al iniciar Windows:
- En XAMPP Control Panel, ve a "Config" → "Autostart modules"
- Marca la casilla de MySQL

¡Con esto deberías poder resolver el error de conexión!

