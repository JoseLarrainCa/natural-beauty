# 📦 Instrucciones para Subir a GitHub

## ✅ Estado Actual
- ✅ Git inicializado
- ✅ Repositorio conectado: https://github.com/JoseLarrainCa/natural-beauty.git
- ✅ Commit inicial realizado
- ⚠️ Falta autenticación para hacer push

## 🔐 Opción 1: Usar GitHub Desktop (Más Fácil)

1. Descarga GitHub Desktop: https://desktop.github.com/
2. Abre GitHub Desktop
3. File → Add Local Repository
4. Selecciona la carpeta: `Base-esteticas`
5. Click en "Publish repository"
6. ¡Listo!

## 🔐 Opción 2: Usar Personal Access Token (HTTPS)

1. Ve a GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Genera un nuevo token con permisos `repo`
3. Copia el token
4. Ejecuta en la terminal:

```bash
cd "Base-esteticas"
git push -u origin main
```

Cuando pida usuario: `JoseLarrainCa`
Cuando pida contraseña: **Pega el token** (no tu contraseña)

## 🔐 Opción 3: Configurar Credenciales de Windows

```bash
cd "Base-esteticas"
git config --global credential.helper wincred
git push -u origin main
```

Luego ingresa tus credenciales de GitHub cuando las pida.

## 📋 Comandos Útiles

```bash
# Ver estado
git status

# Agregar cambios
git add .

# Hacer commit
git commit -m "Descripción de los cambios"

# Subir cambios
git push

# Ver remoto configurado
git remote -v
```

## 🎯 Repositorio
https://github.com/JoseLarrainCa/natural-beauty.git

