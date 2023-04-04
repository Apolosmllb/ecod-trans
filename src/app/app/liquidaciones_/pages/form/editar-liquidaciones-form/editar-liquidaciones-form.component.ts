import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ViajesService} from "../../../../viajes/services/viajes.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {Viaje} from "../../../../viajes/model/viaje";
import {Tile} from "../../../../viajes/pages/form/editar-viaje-form/editar-viaje-form.component";
import {Liquidacion} from "../../../model/liquidacion";
import {LiquidacionesService} from "../../../services/liquidaciones.service";
import {catchError, Observable, retry} from "rxjs";

@Component({
  selector: 'app-editar-liquidaciones-form',
  templateUrl: './editar-liquidaciones-form.component.html',
  styleUrls: ['./editar-liquidaciones-form.component.css']
})
export class EditarLiquidacionesFormComponent {
  tm_response!:string | undefined;
  numViajes!: number | undefined;
  _ruc!: string;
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
      deposito_detraccion: ['No'],  // Add this line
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
    this.updateForm.get('tm')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.updateForm.get('no_viajes')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.updateForm.get('precio_tm')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.updateForm.get('descuento_combustible')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.updateForm.get('abono')?.valueChanges.subscribe(() => this.updateDependentFields());


    this.updateForm.get('deposito_detraccion')?.valueChanges.subscribe(() => this.updateDependentFields());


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
      total: (this.updateForm.value.total),
      detraccion: (this.updateForm.value.detraccion),
      deposito_detraccion: this.updateForm.value.deposito_detraccion,
      total_depositar: (this.updateForm.value.total_depositar),
      tipo: this.updateForm.value.tipo,
      serie: this.updateForm.value.serie,
      numero: this.updateForm.value.numero,
      descuento_combustible: this.updateForm.value.descuento_combustible,
      total_liquidacion:(this.updateForm.value.total_liquidacion) ,
      abono: this.updateForm.value.abono,
      saldo: (this.updateForm.value.saldo),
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
            console.log(Liquidacion),
            this.idLiquidacion = Liquidacion.id,
              this._ruc = Liquidacion.ruc,
              this.getTM(this._ruc),
              this._getNViajes(this._ruc),
              this.updateForm.setValue({
                id: Liquidacion.id,
                fecha: Liquidacion.fecha,
                ruc: Liquidacion.ruc,
                razon_social: Liquidacion.razon_social,
                no_viajes: [0],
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


  getTM(ruc: string) {
    this.service.getTmByRuc(ruc).subscribe(
      (tm) => {
        this.tm_response = tm.totalPesoNeto;

        // Check if the 'tm' control exists before setting its value
        if (this.updateForm.get('tm')) {
          this.updateForm.get('tm')?.setValue(this.tm_response);
        } else {
          console.error('Form control "tm" not found.');
        }
      },
      (error) => {
        console.error('Error fetching TM:', error);
      }
    );
  }

  _getNViajes(ruc: string) {
    this.service.getNViajes(ruc).subscribe(
      (empresa) => {
        this.numViajes = empresa.viajes.length;

        // Check if the 'tm' control exists before setting its value
        if (this.updateForm.get('no_viajes')) {
          this.updateForm.get('no_viajes')?.setValue(this.numViajes);
        } else {
          console.error('Form control "tm" not found.');
        }
      },
      (error) => {
        console.error('Error fetching TM:', error);
      }
    );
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

  updateDependentFields() {
    const tm = this.updateForm.get('tm')?.value ?? 0;
    const n_viajes=  this.updateForm.get('no_viajes')?.value ?? 0;
    const precio_tm = this.updateForm.get('precio_tm')?.value ?? 0;
    const descuento_combustible = this.updateForm.get('descuento_combustible')?.value ?? 0;
    const abono = this.updateForm.get('abono')?.value ?? 0;

    const decimalPlaces = 2;

    const subtotal = parseFloat((tm * precio_tm).toFixed(decimalPlaces));
    const igv = parseFloat((0.18 * subtotal).toFixed(decimalPlaces));
    const total = parseFloat((subtotal + igv).toFixed(decimalPlaces));
    const detraccion = Math.round((total * 0.04));
    const total_depositar = parseFloat((total - detraccion).toFixed(decimalPlaces));
    const total_liquidacion = parseFloat((total_depositar - descuento_combustible).toFixed(decimalPlaces));
    const saldo = Math.round((total_liquidacion - abono));

    const depositoDetraccion = this.updateForm.get('depositoDetraccion')?.value ?? 'NO';
    const deudaDetraccion = depositoDetraccion === 'SI' ? 0 : detraccion;
    this.updateForm.get('deuda_detraccion')?.setValue(deudaDetraccion);


    this.updateForm.get('subtotal')?.setValue(subtotal);
    this.updateForm.get('igv')?.setValue(igv);
    this.updateForm.get('total')?.setValue(total);
    this.updateForm.get('detraccion')?.setValue(detraccion);
    this.updateForm.get('total_depositar')?.setValue(total_depositar);
    this.updateForm.get('total_liquidacion')?.setValue(total_liquidacion);
    this.updateForm.get('saldo')?.setValue(saldo);



  }

}

