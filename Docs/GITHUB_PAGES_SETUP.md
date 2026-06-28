# Guía de Deploy a GitHub Pages

## Pasos para configurar GitHub Pages:

### 1. **Copia tu proyecto a GitHub**
   - Crea un repositorio en GitHub (https://github.com/new)
   - Clona el repositorio localmente
   - Copia los archivos de este proyecto en el repositorio

### 2. **Configura el repositorio para GitHub Pages**
   - Ve a: **Settings** → **Pages**
   - En "Build and deployment":
     - **Source**: Selecciona "GitHub Actions"
   - GitHub Actions deployará automáticamente con cada push a `main` o `master`

### 3. **Configura la BASE URL (si usas subdirectorio)**

Si tu repositorio es un **project page** (ej: `tu-usuario.github.io/mi-proyecto`):

Opción A - Variables de entorno en el workflow:
```yaml
# En .github/workflows/deploy.yml, agrega:
env:
  BASE_URL: /nombre-repo/
```

Opción B - Variables de entorno local:
```bash
BASE_URL=/nombre-repo/ npm run build
```

Si es una **user page** (ej: `tu-usuario.github.io`), la configuración actual funciona bien.

### 4. **Opcionales - Deploy manual local**

Si quieres deployar manualmente necesitas instalar `gh-pages`:

```bash
npm install --save-dev gh-pages
npm run deploy
```

Este comando hará push automático a la rama `gh-pages`.

## Estructura de deploy:

- ✅ Workflow automático: `.github/workflows/deploy.yml`
- ✅ Archivo `.nojekyll`: Asegura que GitHub Page procese correctamente
- ✅ Scripts configurados en `package.json`
- ✅ Vite build optimizado para producción

## Verificar el deploy:

1. Ve a **Actions** en tu repositorio de GitHub
2. Verifica que el workflow `Deploy to GitHub Pages` haya corrido exitosamente
3. Tu sitio estará disponible en la URL mostrada en GitHub Pages Settings

## Troubleshooting:

**Los assets no cargan correctamente:**
- Verifica que la `base` URL en `vite.config.ts` coincida con tu estructura
- Los archivos CSS/JS deben tener rutas relativas correctas

**Página en blanco:**
- Revisa la consola del navegador (F12 → Console) para errores
- Verifica que `dist/index.html` exista tras el build

**El workflow falla:**
- Revisa los logs en GitHub Actions
- Asegúrate de tener Node.js 18+ configurado en el workflow
