import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {Viaje} from "../../../../viajes/model/viaje";
import {Tile} from "../../../../viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {Liquidacion} from "../../../model/liquidacion";
import {LiquidacionesService} from "../../../services/liquidaciones.service";

@Component({
  selector: 'app-editar-liquidaciones-form',
  templateUrl: './editar-liquidaciones-form.component.html',
  styleUrls: ['./editar-liquidaciones-form.component.css']
})
export class EditarLiquidacionesFormComponent {
  loading:boolean = false;
  updateForm!:FormGroup;
  errorMessage: string = '';
  idLiquidacion:number | undefined = 0;
  inputValue = '';
  constructor(private formBuilder: FormBuilder,
              private service:LiquidacionesService,
              private _snackBar: MatSnackBar,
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
      deposito_detraccion: [''],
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
    })
  }
  ngOnInit() {
    this.findArticle();

  }

  updateArticle () {
    this.loading = true;
    const id = 0;
    const liquidacionUpdate: Liquidacion = {
      id: this.updateForm.value.id,
      fecha: this.updateForm.value.fecha,
      ruc: this.updateForm.value.ruc,
      razon_social: this.updateForm.value.razon_social,
      no_viajes: this.updateForm.value.no_viajes,
      tm: this.updateForm.value.tm,
      precio_tm: this.updateForm.value.precio_tm,
      subtotal: this.updateForm.value.subtotal,
      igv: this.updateForm.value.igv,
      total: this.updateForm.value.total,
      detraccion: this.updateForm.value.detraccion,
      deposito_detraccion: this.updateForm.value.deposito_detraccion,
      total_depositar: this.updateForm.value.total_depositar,
      tipo: this.updateForm.value.tipo,
      serie: this.updateForm.value.serie,
      numero: this.updateForm.value.numero,
      descuento_combustible: this.updateForm.value.descuento_combustible,
      total_liquidacion: this.updateForm.value.total_liquidacion,
      abono: this.updateForm.value.abono,
      saldo: this.updateForm.value.saldo,
      deuda_detraccion: this.updateForm.value.deuda_detraccion,
      estado_factura: this.updateForm.value.estado_factura,
      facturacion_cliente: this.updateForm.value.facturacion_cliente,
      numero_factura: this.updateForm.value.numero_factura,
      cuenta_bancaria: this.updateForm.value.cuenta_bancaria,
    }
    if (this.idLiquidacion != null) {
      this.service.update(this.idLiquidacion, liquidacionUpdate).subscribe(data => {
          this.successfulMessage('updated');
          this.router.navigate(['/liquidaciones']);
        },
        (error) => {
          this.errorMessage = error.message;
          this.failedMessage('error');
          this.loading = false;
        })
    }
  }

  findArticle(){
    let id=localStorage.getItem("id");


    this.service.getById(Number(id)).subscribe(
      Liquidacion => {
        this.idLiquidacion = Liquidacion.id,
          this.updateForm.setValue({
            id: Liquidacion.id,
            fecha: Liquidacion.fecha,
            ruc: Liquidacion.ruc,
            razon_social: Liquidacion.razon_social,
            no_viajes: Liquidacion.no_viajes,
            tm: Liquidacion.tm,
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
          },)
        this.loading = false;
      },
      (error) => {
        this.errorMessage = error.message;
        this.failedMessage('error');
        this.loading = false;
        this.inputValue = '';
      },
    )
  }




  successfulMessage(text: string) {
    this._snackBar.open(`Liquidación Actualizada Correctamente`,'', {
      duration: 4000,
      horizontalPosition: 'right',
    });
  }
  failedMessage(text: string) {
    this._snackBar.open(`${this.errorMessage}`,'', {
      duration: 1000,
      verticalPosition: 'top',
      politeness:'polite'
    });
  }
}

