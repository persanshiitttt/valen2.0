# 💕 Web de San Valentín para Carmen

Una web romántica creada con amor por Dani para Carmen.

## 🚀 Cómo subir a Vercel

### Opción 1: Usando GitHub (Recomendado)

1. **Crea un repositorio en GitHub:**
   - Ve a https://github.com/new
   - Dale un nombre (ej: "carmen-valentine")
   - Hazlo privado si quieres
   - NO inicialices con README

2. **Sube los archivos:**
   ```bash
   # Descomprime el ZIP y entra en la carpeta
   cd valentine-carmen
   
   # Inicializa git
   git init
   git add .
   git commit -m "Web de San Valentín para Carmen ❤️"
   git branch -M main
   
   # Conecta con tu repositorio (cambia TU-USUARIO por tu usuario de GitHub)
   git remote add origin https://github.com/TU-USUARIO/carmen-valentine.git
   git push -u origin main
   ```

3. **Despliega en Vercel:**
   - Ve a https://vercel.com
   - Inicia sesión con GitHub
   - Haz clic en "Add New" → "Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente que es Next.js
   - Haz clic en "Deploy"
   - ¡Listo! Tendrás tu web en minutos

### Opción 2: Subida directa a Vercel

1. Instala Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. En la carpeta del proyecto:
   ```bash
   vercel
   ```

3. Sigue las instrucciones en pantalla
4. ¡Tu web estará online!

## 📝 Cómo personalizar el mensaje de amor

En `app/page.js`, busca la sección "Para ti, Carmen" (línea ~160 aproximadamente) y reemplaza el texto placeholder:

```javascript
<p className="text-center text-xl italic">
  "Aquí va tu mensaje de amor..."
</p>
```

Por tu mensaje personal. Puede ser tan largo como quieras.

## 🎨 Características

- ✨ Corazones flotantes animados
- 💝 Diseño rosa y rojo romántico
- 📱 Totalmente responsive (móvil y desktop)
- 🎭 Animaciones suaves al hacer scroll
- 💌 Sección de historia de amor
- 🖼️ Galería de 8 fotos con tus textos personalizados
- ❤️ Espacio para mensaje personalizado

## 🛠️ Tecnologías

- Next.js 14
- React 18
- Tailwind CSS
- Lucide Icons

## 📦 Desarrollo local

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir http://localhost:3000 en tu navegador
```

## ❤️ 

Hecho con amor por Dani para Carmen
San Valentín 2026

---

**Fotos incluidas:**
- foto1.jpeg - Cuando nos conocimos más
- foto2.jpeg - Tu viaje con mi camiseta
- foto3.jpeg - La gitana más guapa
- foto4.jpeg - Paseos por el centro
- foto5.jpeg - Match de outfit
- foto6.jpeg - Día de Quevedo
- foto7.jpeg - La foto que miro cuando estás dormida
- foto8.jpeg - El paisaje eres tú
