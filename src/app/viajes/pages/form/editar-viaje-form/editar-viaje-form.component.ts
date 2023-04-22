import { Component } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {ViajesService} from "../../../services/viajes.service";
import {Viaje} from "../../../model/viaje";
import {Image} from "../../../model/image";
import {ViajeUpdate} from "../../../model/viajeUpdate";
import {MessageService} from "primeng/api";
import {ErrorMessagesService} from "../../../../shared/services/error-messages/error-messages.service";

@Component({
  selector: 'app-editar-viaje-form',
  templateUrl: './editar-viaje-form.component.html',
  styleUrls: ['./editar-viaje-form.component.css']
})
export class EditarViajeFormComponent {

  imagenes: Image[] = [];
  file1!:File | null;
  file2!:File | null;
  file3!:File | null;
  file4!:File | null;
  primeraImagen: string = '';
  segundaImagen: string = '';
  terceraImagen: string = '';
  cuartaImagen: string = '';
  viaje!:Viaje | undefined;
  updateForm!:FormGroup;

  idViaje:number | undefined = 0;
  inputValue = '';
  private formattedDate!: Date;
  isLoading: boolean = false;
  imagesEdited: boolean = false;
  constructor(private formBuilder: FormBuilder,
              private viajesService:ViajesService,
              private errorMessageService: ErrorMessagesService,
              private router: Router)
  {
    this.updateForm = this.formBuilder.group({
      id: ['', Validators.required],
      fecha: ['', Validators.required],
      empresaRuc: [''],
      noGuiaRemision: [''],
      guiaEdcotrans: [''],
      guiaTerceros: [''],
      tracto: ['', Validators.required],
      tolva: ['', Validators.required],
      conductor: [''],
      ticket: [''],
      pesoBruto: [0.0],
      tara: [0.0],
      pesoNeto: [0.0],
      balCliente: [0.0],
      operativo: [''],
      observacion: [''],
    });

  }
  ngOnInit() {
    this.findArticle();
      this.updateForm.get('tara')?.valueChanges.subscribe(() => this.updateDependentFields());
      this.updateForm.get('pesoBruto')?.valueChanges.subscribe(() => this.updateDependentFields());
  }

  updateViaje () {
    this.startLoading();

    if(this.viaje?.fecha != this.updateForm.value.fecha) {
      const isoString = this.updateForm.value.fecha.toISOString();
       this.formattedDate = isoString.slice(0, 10);
    }
    let id=localStorage.getItem("idViaje");

    const viajeUpdate: ViajeUpdate = {
      id: this.updateForm.value.id,
      fecha: this.formattedDate,
      empresaRuc: this.updateForm.value.empresaRuc,
      noGuiaRemision: this.updateForm.value.noGuiaRemision,
      guiaEdcotrans: this.updateForm.value.guiaEdcotrans,
      guiaTerceros: this.updateForm.value.guiaTerceros,
      tracto: this.updateForm.value.tracto,
      tolva: this.updateForm.value.tolva,
      conductor: this.updateForm.value.conductor,
      ticket: this.updateForm.value.ticket,
      pesoBruto: this.updateForm.value.pesoBruto,
      tara: this.updateForm.value.tara,
      pesoNeto: this.updateForm.value.pesoNeto,
      balCliente: this.updateForm.value.balCliente,
      operativo: this.updateForm.value.operativo,
      observacion: this.updateForm.value.observacion,
    }
    if (this.imagesEdited) {
      viajeUpdate.guiaImages = this.imagenes;
    }
    if (this.idViaje != null) {
      this.viajesService.update(Number(id),viajeUpdate).subscribe(data => {
          this.router.navigate(['/viajes']);
          this.stopLoading();
        },
        (error) => {
          this.errorMessageService.showError(error.message);
          this.stopLoading();
        })
    }
  }
  findArticle(){
    let id=localStorage.getItem("idViaje");
    this.startLoading()
    this.viajesService.getById(Number(id)).subscribe(
      viaje => {
        this.viaje = viaje;
        if (viaje.guiaImages !== undefined) {
          this.imagenes = viaje.guiaImages;
        }

        this.idViaje = viaje.id,
          this.updateForm.setValue({
            id: viaje.id,
            fecha: viaje.fecha,
            empresaRuc: viaje.empresaRuc,
            noGuiaRemision: viaje.noGuiaRemision,
            guiaEdcotrans: viaje.guiaEdcotrans,
            guiaTerceros: viaje.guiaTerceros,
            tracto: viaje.tracto,
            tolva: viaje.tolva,
            conductor: viaje.conductor,
            ticket: viaje.ticket,
            pesoBruto: viaje.pesoBruto,
            tara: viaje.tara,
            pesoNeto: viaje.pesoNeto,
            balCliente: viaje.balCliente,
            operativo: viaje.operativo,
            observacion: viaje.observacion,
          },)
        this.stopLoading()
      },
      (error) => {
        this.errorMessageService.showError(error.message);
        this.stopLoading()
        this.inputValue = '';
      },
    )

  }

  async compressImage(file: File, targetSizeKB: number = 150): Promise<string> {
    const targetSizeBytes = targetSizeKB * 1024;

    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const originalImage = new Image();
        originalImage.src = reader.result as string;

        originalImage.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = originalImage.width;
          canvas.height = originalImage.height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(originalImage, 0, 0, originalImage.width, originalImage.height);

          let quality = 0.9;
          let compressedDataURL = '';

          do {
            compressedDataURL = canvas.toDataURL('image/jpeg', quality);
            quality -= 0.1;
          } while (compressedDataURL.length > targetSizeBytes && quality >= 0);

          resolve(compressedDataURL);
        };
      };
    });
  }
  async primeraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file1 = inputElement?.files?.[0] || null;

    if (this.file1) {
      this.imagesEdited = true;
      const reducedQualityImageUrl = await this.compressImage(this.file1, 150);

      const imagen = {
        tipo_guia: 'GR',
        url: reducedQualityImageUrl
      };

      let index = this.imagenes?.findIndex(img => img.tipo_guia === 'GR');
      if (typeof index !== 'undefined' && index !== -1) {
        this.imagenes[index] = imagen;
      } else {
        this.imagenes?.push(imagen);
      }
    }
  }
  async segundaImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file2 = inputElement?.files?.[0] || null;

    if (this.file2) {
      this.imagesEdited = true;
      const reducedQualityImageUrl = await this.compressImage(this.file2, 150);
      const imagen = {
        tipo_guia: 'GT',
        url: reducedQualityImageUrl
      };

      let index = this.imagenes?.findIndex(img => img.tipo_guia === 'GT');
      if (typeof index !== 'undefined' && index !== -1) {
        this.imagenes[index] = imagen;
      } else {
        this.imagenes?.push(imagen);
      }
    }
  }
  async terceraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file3 = inputElement?.files?.[0] || null;

    if (this.file3 ) {
      this.imagesEdited = true;
      const reducedQualityImageUrl = await  this.compressImage(this.file3, 150);
        const imagen = {
          tipo_guia:'TP',
          url:  reducedQualityImageUrl,
        };
        let index = this.imagenes?.findIndex(img => img.tipo_guia === 'TP');
        if (typeof index !== 'undefined' && index !== -1) {
          this.imagenes[index] = imagen;
        } else {
          this.imagenes?.push(imagen);
        }
    }
  }
  async cuartaImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file4 = inputElement?.files?.[0] || null;

    if (this.file4 ) {
      this.imagesEdited = true;
      const reducedQualityImageUrl = await  this.compressImage(this.file4, 150);
        const imagen = {
          tipo_guia:'TC',
          url:  reducedQualityImageUrl,
        };
        let index = this.imagenes?.findIndex(img => img.tipo_guia === 'TC');
        if (typeof index !== 'undefined' && index !== -1) {
          this.imagenes[index] = imagen;
        } else {
          this.imagenes?.push(imagen);
        }

    }
  }
  getImageUrl(tipo_guia: string): string | undefined {
    const img = this.imagenes.find(img => img.tipo_guia === tipo_guia);
    if (img) {
      return img.url;
    } else if (this.viaje && this.viaje.guiaImages) {
      const viajeImg = this.viaje.guiaImages.find(img => img.tipo_guia === tipo_guia);
      return viajeImg ? viajeImg.url : undefined;
    }
    return undefined;
  }

  updateDependentFields() {
    const pesoBruto = this.updateForm.get('pesoBruto')?.value ?? 0;
    const tara = this.updateForm.get('tara')?.value ?? 0;
    const pesoNeto = parseFloat((pesoBruto - tara).toFixed(2));
    this.updateForm.get('pesoNeto')?.setValue(pesoNeto);
  }

  aMayusculas(inputElement: HTMLInputElement) {
    inputElement.value =  inputElement.value.toUpperCase();
  }

  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }

}
