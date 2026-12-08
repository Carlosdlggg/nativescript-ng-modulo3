import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptModule, registerElement } from '@nativescript/angular'
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular'

import { AppRoutingModule } from './app-routing.module'
import { AppComponent } from './app.component'
import { NoticiasService } from './domain/noticias.service'

// Registro del componente del plugin pull to refresh para usarlo en las vistas
registerElement('PullToRefresh', () => require('@nativescript-community/ui-pulltorefresh').PullToRefresh)

@NgModule({
  bootstrap: [AppComponent],
  imports: [AppRoutingModule, NativeScriptModule, NativeScriptUISideDrawerModule],
  declarations: [AppComponent],
  // Servicio registrado a nivel global (una instancia para toda la app)
  providers: [NoticiasService],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
