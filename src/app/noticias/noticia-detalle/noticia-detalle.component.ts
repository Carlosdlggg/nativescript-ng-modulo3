import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { Noticia, NoticiasService } from '~/app/domain/noticias.service'

@Component({
  standalone: false,
  selector: 'NoticiaDetalle',
  templateUrl: './noticia-detalle.component.html',
})
export class NoticiaDetalleComponent implements OnInit {
  noticia: Noticia | undefined

  constructor(
    private route: ActivatedRoute,
    private noticiasService: NoticiasService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'))
    this.noticia = this.noticiasService.buscarPorId(id)
  }

  onRegresar(): void {
    this.routerExtensions.back()
  }
}
