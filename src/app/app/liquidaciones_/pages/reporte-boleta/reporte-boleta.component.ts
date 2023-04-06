import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {LiquidacionesService} from "../../services/liquidaciones.service";
import {Router} from "@angular/router";
import {Liquidacion} from "../../model/liquidacion";

@Component({
  selector: 'app-reporte-boleta',
  templateUrl: './reporte-boleta.component.html',
  styleUrls: ['./reporte-boleta.component.css']
})
export class ReporteBoletaComponent {

  detraccion = 'Detraccion';
  _ruc!: string;
  loading:boolean = false;
  updateForm!:FormGroup;
  errorMessage: string = '';
  idLiquidacion:number | undefined = 0;
  inputValue = '';

  constructor(private formBuilder: FormBuilder,
              private service:LiquidacionesService,
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      fecha: ['', Validators.required],
      ruc: ['', Validators.required],
      razon_social: ['', Validators.required],
      no_viajes: [''],
      tm: [''],
      precio_tm: [''],
      subtotal: [''],
      igv: [''],
      total: [''],
      detraccion: [''],
      deposito_detraccion: ['No'],
      total_depositar: [''],
      tipo: [''],
      serie: [''],
      numero: [''],
      descuento_combustible: [''],
      total_liquidacion: [''],
      abono: [''],
      saldo: [''],
      deuda_detraccion: [''],
      estado_factura: [''],
      facturacion_cliente: [''],
      numero_factura: [''],
      cuenta_bancaria: [''],
    });

    this.updateForm.get('fecha')?.disable();
    this.updateForm.get('ruc')?.disable();
    this.updateForm.get('razon_social')?.disable();
    this.updateForm.get('no_viajes')?.disable();
    this.updateForm.get('tm')?.disable();
    this.updateForm.get('igv')?.disable();
    this.updateForm.get('total_liquidacion')?.disable();
    this.updateForm.get('detraccion')?.disable();
    this.updateForm.get('total_depositar')?.disable();
    this.updateForm.get('saldo')?.disable();
    this.updateForm.get('deuda_detraccion')?.disable();
    this.updateForm.get('subtotal')?.disable();
    this.updateForm.get('total')?.disable();

  }
  ngOnInit() {
    this.findArticle();

  }



  findArticle(){
    let id=localStorage.getItem("idLiquidacion");
    this.service.getById(Number(id)).subscribe(
      Liquidacion => {
        console.log(Liquidacion),
          this.idLiquidacion = Liquidacion.id,
          this._ruc = Liquidacion.ruc,
          this.updateForm.setValue({
            id: Liquidacion.id,
            fecha: Liquidacion.fecha,
            ruc: Liquidacion.ruc,
            razon_social: Liquidacion.razon_social,
            no_viajes:[0],
            tm: [0],
            precio_tm: Liquidacion.precio_tm,
            subtotal: Liquidacion.subtotal,
            igv: Liquidacion.igv,
            total: Liquidacion.total,
            detraccion: Liquidacion.detraccion,
            deposito_detraccion: Liquidacion.deposito_detraccion,
            total_depositar: Liquidacion.total_depositar,
            tipo: Liquidacion.tipo,
            serie: Liquidacion.serie,
            numero: Liquidacion.numero,
            descuento_combustible: Liquidacion.descuento_combustible,
            total_liquidacion: Liquidacion.total_liquidacion,
            abono: Liquidacion.abono,
            saldo: Liquidacion.saldo,
            deuda_detraccion: Liquidacion.deuda_detraccion,
            estado_factura: Liquidacion.estado_factura,
            facturacion_cliente: Liquidacion.facturacion_cliente,
            numero_factura: Liquidacion.numero_factura,
            cuenta_bancaria: Liquidacion.cuenta_bancaria,

          },);
        console.log("Después de asignar no_viajes:", Liquidacion.no_viajes);
        this.loading = false;
      },
      (error) => {
        this.errorMessage = error.message;
        this.loading = false;
        this.inputValue = '';
      },
    )
  }

}
