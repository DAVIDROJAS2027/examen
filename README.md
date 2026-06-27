# 🚦 Simulacro Examen Teórico de Conducción

Página web tipo examen con **121 preguntas** basadas en lo visto en clase sobre la licencia de conducción (Código Nacional de Tránsito · Ley 769 de 2002), más preguntas complementarias de práctica.

## ✨ Características

- Preguntas de selección múltiple (A, B, C, D) con **una respuesta correcta** y varias incorrectas.
- Las opciones se **barajan** en cada intento para que no te aprendas la posición.
- Elige cuántas preguntas responder (10, 20, 40 o todas).
- **Puntaje final** con porcentaje y veredicto (Aprobado / Casi / Sigue practicando).
- **Revisión** de cada pregunta: muestra tu respuesta y la correcta.
- Botón para ver **solo las incorrectas**.
- Categorías: Señales, Artículos, Mecánica y Seguridad.

## ▶️ Probar en tu computador

Solo abre el archivo `index.html` en cualquier navegador (doble clic). No necesita instalar nada.

## 🌐 Desplegar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `examen-conduccion`).
2. Sube estos archivos al repositorio:
   - `index.html`
   - `styles.css`
   - `questions.js`
   - `app.js`
   - `README.md`

   Desde la terminal:
   ```bash
   git init
   git add .
   git commit -m "Simulacro examen de conducción"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/examen-conduccion.git
   git push -u origin main
   ```
3. En GitHub ve a **Settings → Pages**.
4. En *Build and deployment → Source* elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
6. Espera 1–2 minutos. Tu examen quedará disponible en:
   `https://TU_USUARIO.github.io/examen-conduccion/`

## ➕ Agregar o editar preguntas

Edita el archivo `questions.js`. Cada pregunta tiene este formato:

```js
{ cat:"Señales",
  q:"¿Texto de la pregunta?",
  opts:["Opción correcta","Incorrecta 1","Incorrecta 2","Incorrecta 3"],
  a:0 },   // a = índice de la respuesta correcta dentro de opts (0 = la primera)
```

> Tip: el campo `a` indica la posición correcta **antes** de barajar. Aunque la
> escribas de primera, la página la mostrará en orden aleatorio.
