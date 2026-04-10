# 📘 Guía para Subir FleetPro a GitHub

Esta guía te ayudará a subir el proyecto FleetPro a GitHub paso a paso.

## 🎯 Opción 1: Usar el Script Automático (Recomendado)

1. Abre una terminal en la carpeta del proyecto
2. Ejecuta el script:
```bash
chmod +x github-setup.sh
./github-setup.sh
```
3. Sigue las instrucciones en pantalla

---

## 📝 Opción 2: Comandos Manuales

### Paso 1: Crear Repositorio en GitHub

1. Ve a https://github.com/new
2. Ingresa el nombre del repositorio (ej: `fleetpro`)
3. **IMPORTANTE**: NO marques las opciones de:
   - Add a README file
   - Add .gitignore
   - Choose a license
4. Haz clic en **"Create repository"**
5. Copia la URL del repositorio (HTTPS o SSH)

### Paso 2: Configurar Git Local

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
# Inicializar repositorio git
git init --initial-branch=main

# Configurar tu nombre y email (si no lo has hecho)
git config user.name "Tu Nombre"
git config user.email "tu@email.com"

# Agregar todos los archivos
git add .

# Hacer el primer commit
git commit -m "🎉 Initial commit: FleetPro - Sistema de Gestión de Flotas"
```

### Paso 3: Conectar con GitHub

```bash
# Agregar el repositorio remoto (reemplaza con tu URL)
git remote add origin https://github.com/tu-usuario/fleetpro.git

# Subir el código
git push -u origin main
```

### Paso 4: Verificar

Ve a `https://github.com/tu-usuario/fleetpro` y verifica que todos los archivos estén subidos.

---

## 🔐 Autenticación

### Opción A: HTTPS (más simple)

Git te pedirá tu usuario y contraseña de GitHub. 
**Nota**: Usa un **Personal Access Token** en lugar de tu contraseña.

Para crear un token:
1. Ve a https://github.com/settings/tokens
2. Haz clic en "Generate new token (classic)"
3. Selecciona el scope `repo`
4. Genera y copia el token
5. Úsalo como contraseña cuando git lo solicite

### Opción B: SSH (más seguro)

Si prefieres usar SSH:

```bash
# Generar clave SSH (si no tienes)
ssh-keygen -t ed25519 -C "tu@email.com"

# Copiar la clave pública
cat ~/.ssh/id_ed25519.pub

# Agregar la clave en GitHub:
# https://github.com/settings/ssh/new
```

Luego usa la URL SSH:
```bash
git remote add origin git@github.com:tu-usuario/fleetpro.git
```

---

## 🚀 Desplegar desde GitHub

### Vercel (Recomendado)

1. Ve a https://vercel.com/new
2. Importa tu repositorio de GitHub
3. Configura:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Haz clic en **Deploy**

### Netlify

1. Ve a https://app.netlify.com/start
2. Conecta con GitHub
3. Selecciona tu repositorio
4. Configura:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Haz clic en **Deploy site**

### GitHub Pages

1. Ve a la configuración de tu repositorio
2. En la sección **Pages**
3. Selecciona la rama `main` y carpeta `/ (root)`
4. Guarda los cambios

---

## 🔄 Actualizar el Código

Después de hacer cambios:

```bash
# Ver cambios
git status

# Agregar archivos modificados
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir a GitHub
git push
```

---

## ❓ Solución de Problemas

### Error: "fatal: not a git repository"
```bash
git init --initial-branch=main
```

### Error: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/tu-usuario/fleetpro.git
```

### Error: "failed to push some refs"
```bash
# Obtener cambios remotos primero
git pull origin main

# Luego intentar push nuevamente
git push origin main
```

### Error de autenticación
- Verifica que tu token/credenciales sean correctos
- Si usas HTTPS, prueba: `git config --global credential.helper cache`

---

## 📚 Recursos Útiles

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)

---

## ✅ Checklist

- [ ] Repositorio creado en GitHub
- [ ] Git inicializado localmente
- [ ] Commit inicial realizado
- [ ] Repositorio remoto configurado
- [ ] Código subido a GitHub
- [ ] Proyecto desplegado (opcional)

---

¿Necesitas ayuda? Abre un issue en el repositorio o contacta al autor.
