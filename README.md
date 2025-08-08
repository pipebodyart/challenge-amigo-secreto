# 🎁 Amigo Secreto

**Proyecto:** Aplicación web simple para realizar un sorteo de "Amigo Secreto".  
**Tecnologías:** HTML, CSS y JavaScript (vanilla).  
**Estado:** Listo para ejecutar localmente. Este README explica cómo usar, documentar con capturas y publicar en GitHub.

## 📌 Descripción
Permite a los usuarios ingresar nombres en una lista y luego sortear aleatoriamente quién es el "amigo secreto". Tiene validaciones básicas (no acepta entradas vacías ni números) y muestra la lista de participantes en pantalla.

## ✨ Funcionalidades
- **Agregar nombres:** Ingresar un nombre en el campo y hacer clic en **Adicionar**.
- **Validación:** No se permiten entradas vacías ni cadenas con números o caracteres especiales (solo letras y espacios).
- **Visualización:** Los nombres agregados se muestran en una lista.
- **Sorteo aleatorio:** Al presionar **Sortear Amigo** se elige un nombre al azar y se muestra en la pantalla.

## ▶️ Uso (ejecución local)
1. Clona o descarga este repositorio.
2. Abre `index.html` en tu navegador (doble clic o `Abrir con`).
3. En la página:
   - Escribe un nombre (ej: `María`) en el campo y haz clic en **Adicionar**.
   - Verás el nombre en la lista.
   - Agrega varios nombres y luego haz clic en **Sortear Amigo** para mostrar el resultado.

## ✅ Validaciones importantes
- El campo no puede quedar vacío.
- Solo se permiten letras (a–z, A–Z), vocales con tilde (á, é, í, ó, ú), `ñ` y espacios.
- Si se ingresa un valor inválido se mostrará una alerta.

## 🗂 Estructura del proyecto

challenge-amigo-secreto_esp-main/
├─ index.html
├─ style.css
├─ app.js
└─ assets/
   ├─ amigo-secreto.png
   ├─ play_circle_outline.png
   ├─ screenshots/    ← coloca aquí las capturas (agregar manualmente)
   └─ videos/         ← coloca aquí los videos (opcional)
```

## 📸 Cómo agregar capturas de pantalla y videos al README
1. Toma las capturas:
   - **Windows:** `Win + Shift + S` (Recorte y anotación) o la herramienta `Snipping Tool`.
   - **macOS:** `Cmd + Shift + 4` y arrastra para seleccionar.
   - **Linux (GNOME):** `PrtScn` o `gnome-screenshot`.
2. Guarda las imágenes en `assets/screenshots/` con nombres claros, por ejemplo:
   - `assets/screenshots/agregar_nombre.png`
   - `assets/screenshots/sorteo_resultado.png`
3. Inserta las imágenes en el README con Markdown:
```markdown
![Agregar nombre](assets/agregar_nombre.png)
![Resultado del sorteo](assets/sorteo_resultado.png)
![Resultado del sorteo](assets/sorteo_resultado.png)
```
4. Para video (opcional), coloca el archivo en `assets/videos/sorteo.mp4` y usa HTML en el README:
```html
<video src="assets/videos/sorteo.mp4" controls width="640">Tu navegador no soporta video.</video>
```
> **Tip:** Empieza con imágenes. Un GIF corto o un MP4 de <10–30 segundos es ideal para mostrar el flujo.


## 🧾 Licencia
Este proyecto está bajo la licencia **MIT** — puedes copiar y adaptar el código libremente.

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy...

## 🤝 Contribuciones
Si alguien quiere mejorar la UI, agregar tests, o crear una versión con servidor (Node/Express), ¡las contribuciones son bienvenidas! Crea un fork y haz un Pull Request.




