import {Component} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {Liquidacion} from "../../../model/liquidacion";
import {LiquidacionesService} from "../../../services/liquidaciones.service";
import {EmpresasService} from "../../../services/empresas.service";
import {ErrorMessagesService} from "../../../../shared/services/error-messages/error-messages.service";

@Component({
  selector: 'app-editar-liquidaciones-form',
  templateUrl: './editar-liquidaciones-form.component.html',
  styleUrls: ['./editar-liquidaciones-form.component.css']
})


export class EditarLiquidacionesFormComponent {
  detraccion = 0;
  total = 0.0;
  updatingDetraccion = true;
  detraccionCalculada = 0;
  isLoading: boolean = false;
  tm_response!: string | undefined;
  detra_value = true;
  tm_value = true;
  tmEnpoint = 0.0;
  balEnpoint = 0.0;
  _ruc!: string;
  loading: boolean = false;
  updateForm!: FormGroup;
  idLiquidacion: number | undefined = 0;
  inputValue = '';
  depositoDetraccionOptions: any[] = [
    {label: 'No', value: 'No'},
    {label: 'SI', value: 'SI'}
  ];
  estadoFacturaOptions: any[] = [
    {label: 'PAGADO', value: 'PAGADO'},
    {label: 'PENDIENTE', value: 'PENDIENTE'}
  ];

  constructor(private formBuilder: FormBuilder,
              private service: LiquidacionesService,
              private serviceEmpresa: EmpresasService,
              private errorMessagesService: ErrorMessagesService,
              private router: Router) {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      fecha: ['', Validators.required],
      ruc: ['', Validators.required],
      razon_social: ['', Validators.required],
      no_viajes: [''],
      tm: [''],
      tm_rate: this.tm_value,
      precio_tm: [''],
      subtotal: [''],
      igv: [''],
      total: [''],
      detraccion: [''],
      detraccion_rate: this.detra_value,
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

  }

  ngOnInit() {
    this.findArticle();
    this.updateForm.get('precio_tm')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.updateForm.get('deposito_detraccion')?.valueChanges.subscribe(() => this.depositoUpdate());
    this.updateForm.get('abono')?.valueChanges.subscribe(() => this.abonoUpdate());
    this.updateForm.get('descuento_combustible')?.valueChanges.subscribe(() => this.updateDependentFields());


  }

  updateArticle() {
    this.loading = true;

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
      esBalCliente: this.updateForm.value.tm_rate,
      detraccion: (this.updateForm.getRawValue().detraccion),
      deposito_detraccion: this.updateForm.value.deposito_detraccion,
      total_depositar: this.updateForm.value.total_depositar,
      tipo: this.updateForm.value.tipo,
      serie: this.updateForm.value.serie,
      numero: this.updateForm.value.numero,
      descuento_combustible: this.updateForm.value.descuento_combustible,
      total_liquidacion: (this.updateForm.value.total_liquidacion),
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
          this.router.navigate(['/liquidaciones']);
        },
        (error) => {
          this.errorMessagesService.showError(error.message);
          this.loading = false;
        })
    }
  }

  findArticle() {
    let id = Number(localStorage.getItem("idLiquidacion"));
    this.service.getById(id).subscribe(
      Liquidacion => {
        this.idLiquidacion = Liquidacion.id
        this._ruc = Liquidacion.ruc;
        this.calcularDetraccion();
        this.loading = false;
        this.updateForm.get('detraccion')?.patchValue(Liquidacion.detraccion);

        const totalAux = parseFloat((this.updateForm.getRawValue().total * 0.04).toFixed(2));
        const detraAux = this.updateForm.getRawValue().detraccion;

        console.log(totalAux, detraAux);
        this.detra_value = totalAux === detraAux;

        if (Liquidacion.esBalCliente === 0) {
          this.tm_value = false;
        } else this.tm_value = true;

        this.updateForm.get('detraccion_rate')?.setValue(this.detra_value);

        this.updateForm.setValue({
          id: Liquidacion.id,
          fecha: Liquidacion.fecha,
          ruc: Liquidacion.ruc,
          razon_social: Liquidacion.razon_social,
          no_viajes: Liquidacion.no_viajes,
          tm: this.getValue(Liquidacion.esBalCliente, id),
          tm_rate: this.tm_value,
          precio_tm: Liquidacion.precio_tm,
          subtotal: Liquidacion.subtotal,
          igv: Liquidacion.igv,
          total: Liquidacion.total,
          detraccion: Math.round(Liquidacion.detraccion),
          detraccion_rate: this.detra_value,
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

        this.loading = false;
      },
      (error) => {
        this.errorMessagesService.showError(error.message);
        this.loading = false;
        this.inputValue = '';
      },
    )
  }


  updateDependentFields() {
    const decimalPlaces = 2;
    const tm = this.updateForm.get('tm')?.value ?? 0;
    const precio_tm = this.updateForm.get('precio_tm')?.value ?? 0;
    const descuento_combustible = this.updateForm.get('descuento_combustible')?.value ?? 0;
    const abono = this.updateForm.get('abono')?.value ?? 0;
    const subtotal = parseFloat((tm * precio_tm).toFixed(decimalPlaces));
    const igv = parseFloat((0.18 * subtotal).toFixed(decimalPlaces));
    this.total = parseFloat((subtotal + igv).toFixed(decimalPlaces));
    const detraccionRate = this.updateForm.get('detraccion_rate')?.value ?? false;

    if (detraccionRate) {
      this.detraccion = Math.round((this.total * 0.04));
    } else {
      this.detraccion = this.updateForm.get('detraccion')?.value;
    }
    this.updateForm.patchValue({detraccion: this.detraccion});

    const total_depositar = parseFloat((this.total - this.detraccion).toFixed(decimalPlaces));
    const total_liquidacion = parseFloat((total_depositar - descuento_combustible).toFixed(decimalPlaces));
    const saldo = Math.abs(Math.round(total_liquidacion - abono));
    const depositoDetraccion = this.updateForm.get('deposito_detraccion')?.value ?? 'NO';
    const deudaDetraccion = depositoDetraccion === 'SI' ? 0 : this.detraccion;

    this.updateForm.get('deuda_detraccion')?.setValue(deudaDetraccion);
    this.updateForm.get('subtotal')?.setValue(subtotal);
    this.updateForm.get('igv')?.setValue(igv);
    this.updateForm.get('total')?.setValue(this.total);
    this.updateForm.get('total_depositar')?.setValue(total_depositar);
    this.updateForm.get('total_liquidacion')?.setValue(total_liquidacion);
    this.updateForm.get('saldo')?.setValue(saldo);
  }


  depositoUpdate() {
    const depositoDetraccion = this.updateForm.get('deposito_detraccion')?.value ?? 'NO';
    const deudaDetraccion = depositoDetraccion === 'SI' ? 0 : this.detraccion;
    this.updateForm.get('deuda_detraccion')?.setValue(deudaDetraccion);
  }

  abonoUpdate() {
    const total_liquidacion = this.updateForm.get('total_liquidacion')?.getRawValue();
    const abono = this.updateForm.get('abono')?.getRawValue();
    const saldo = Math.abs(Math.round(total_liquidacion - abono));
    this.updateForm.get('saldo')?.setValue(saldo);
  }

  updateDetraccion() {

    const detraccionRateControl = this.updateForm.get('detraccion_rate');

    if (detraccionRateControl?.value == true) {
      const total = this.updateForm.get('total')?.value;
      const detraccion = Math.round(total * 0.04);
      this.updateForm.get('detraccion')?.setValue(detraccion);
      this.updatingDetraccion = true;
    } else {

      this.updatingDetraccion = true;
    }

    this.updateDependentFields();
  }

  calcularDetraccion() {
    const total = this.updateForm.getRawValue().total;
    this.detraccionCalculada = Math.round(total * 0.04);
  }

  getTm(id: number) {
    this.startLoading();
    this.service.getByNeto(id).subscribe(
      (data) => {
        this.tmEnpoint = data.totalPesoNeto;
        this.updateForm.get('tm')?.setValue(this.tmEnpoint);
        this.updateDependentFields();
        this.stopLoading();
      }
    )
  }

  getBal(id: number) {

    this.startLoading();
    this.service.getByBal(id).subscribe((data) => {
      this.balEnpoint = data.totalBalCliente;
      this.updateForm.get('tm')?.setValue(this.balEnpoint);
      this.updateDependentFields();
      this.stopLoading();
    })
  }

  getValue(bal: number | undefined, id: number) {
    if (bal === 0) {
      this.getTm(id);
      return this.tmEnpoint;
    }
    this.getBal(id);
    return this.balEnpoint;
  }


  change() {
    let id = Number(localStorage.getItem("idLiquidacion"));
    const tmCheck = this.updateForm.get('tm_rate');
    if (tmCheck?.value == true) {
      this.getBal(id);
    } else {
      this.getTm(id);
    }
  }

  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }


}
