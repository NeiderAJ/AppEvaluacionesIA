# AppEvaluacionesIA - Instrucciones para copiar, ejecutar y desplegar


Sigue estos pasos EXACTOS en tu máquina (VS Code):


1. Crea carpeta `AppEvaluacionesIA` y copia la estructura y todos los archivos indicados.
2. Coloca tu foto `mifoto.png` en `public/assets/mifoto.png`.
3. Abre la carpeta con VS Code y abre una terminal integrada.
4. Ejecuta:


```bash
npm install
npm start
```


5. Verifica localmente en http://localhost:3000 que la app carga. Si todo bien, crea un repo en GitHub llamado `AppEvaluacionesIA` (nombre exacto recomendable).
6. Agrega el `homepage` en package.json reemplazando `<TU_USUARIO_GITHUB>` por tu usuario.
7. Inicializa git, sube y despliega con `gh-pages` o configura GitHub Actions. Ejemplo con gh-pages:


```bash
npm install --save-dev gh-pages
git init
git add .
git commit -m "Inicial: AppEvaluacionesIA"
git branch -M main
git remote add origin https://github.com/<TU_USUARIO_GITHUB>/AppEvaluacionesIA.git
git push -u origin main
npm run deploy
```