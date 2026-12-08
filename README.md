# NativeScript + Angular — Módulo 3: formularios, animaciones y splash screen

Proyecto del módulo 3 del curso **Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux** (Coursera – Universidad Austral).

Continúa el proyecto del módulo 2 (template [`template-drawer-navigation-ng`](https://github.com/NativeScript/template-drawer-navigation-ng) + módulo **Noticias**). Lo nuevo está en la página **Buscar** del side drawer.

## Cómo correrlo

```bash
npm install
ns run android   # o: ns run ios
```

Plugins usados: `@nativescript-community/ui-pulltorefresh` y `@triniwiz/nativescript-toasty`.

## Dónde está cada punto de la consigna

| # | Requisito | Archivo(s) |
|---|-----------|-----------|
| 1 | Página de búsqueda con ListView y plantilla anidada con FlexboxLayout | `src/app/search/search.component.html` (`ListView` → `ng-template` → `FlexboxLayout` con otro `FlexboxLayout` adentro) |
| 2 | Navegación de listado a detalle con `RouterExtensions.navigate` | `search.component.ts` → `onItemTap()` navega a `/noticias/detalle/:id` (`src/app/noticias/noticia-detalle/`) |
| 3 | Pull to refresh que agrega elementos | `search.component.html` (`<PullToRefresh (refresh)>`) y `onPullToRefresh()` que llama a `NoticiasService.agregarAleatoria()`; registro del elemento en `src/app/app.module.ts` |
| 4 | Diálogo tipo *action* que modifica un atributo del objeto | Botón **Categoría** en cada ítem → `onCambiarCategoria()` usa `Dialogs.action` y cambia `noticia.categoria` |
| 5 | Toast | `src/app/shared/toast.ts` (plugin nativescript-toasty), usado al buscar, refrescar, cambiar categoría y en los gestos |
| 6 | Two way binding `[()]` | `<TextField [(ngModel)]="termino">` en el formulario de búsqueda |
| 7 | Validador personalizado con directiva | `src/app/shared/min-longitud.directive.ts` (`NG_VALIDATORS`), usado con `minLongitud="3"` y mensaje de error en la vista |
| 8 | Detección de gestos | Ícono del encabezado: `(doubleTap)` ordena A-Z y `(longPress)` reinicia la búsqueda |
| 9 | Animación en ícono | Ícono de buscar rota 360° (`animate({ rotate })`) y el del encabezado cambia de color y escala |
| 10 | Splash screen personalizado para Android | `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml`, color `splash_background` en `values/colors.xml` y `logo.png` propio en `drawable-*` |
