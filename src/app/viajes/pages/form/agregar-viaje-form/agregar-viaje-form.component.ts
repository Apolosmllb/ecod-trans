import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Router} from "@angular/router";
import {ViajeAdd} from "../../../model/viajeAdd";
import {ViajesService} from "../../../services/viajes.service";
import {DomSanitizer} from "@angular/platform-browser";
import {Image} from "../../../model/image";
import {MessageService} from "primeng/api";
import {ErrorMessagesService} from "../../../../shared/services/error-messages/error-messages.service";


@Component({
  selector: 'app-agregar-viaje-form',
  templateUrl: './agregar-viaje-form.component.html',
  styleUrls: ['./agregar-viaje-form.component.css']
})
export class AgregarViajeFormComponent{
  imagenes: Image[] = [];
  isLoading: boolean = false;
  file1!:File | null;
  file2!:File | null;
  file3!:File | null;
  file4!: File | null;
  primeraImagen: string = '';
  segundaImagen: string = '';
  terceraImagen: string = '';
  cuartaImagen: string = '';
  loading:boolean = false;
  addForm!:FormGroup;


  constructor(private formBuilder: FormBuilder, private viajesService:ViajesService,
              private errorMessageService:ErrorMessagesService,

              private router: Router, private sanitizer: DomSanitizer)
  {
    this.addForm = this.formBuilder.group({
      fecha: ['', Validators.required],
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
    })
  }

  ngOnInit() {
    this.addForm.get('tara')?.valueChanges.subscribe(() => this.updateDependentFields());
    this.addForm.get('pesoBruto')?.valueChanges.subscribe(() => this.updateDependentFields());
    }
  addArticle () {
    this.startLoading();
    if(this.imagenes.length === 0) {
      const imagen1: Image = {url: this.primeraImagen, tipo_guia: 'GR'};
      const imagen2: Image = {url: this.segundaImagen, tipo_guia: 'GT'};
      const imagen3: Image = {url: this.terceraImagen, tipo_guia: 'TC'};
      const imagen4: Image = {url: this.terceraImagen, tipo_guia: 'TP'};
      this.imagenes.push(imagen1);
      this.imagenes.push(imagen2);
      this.imagenes.push(imagen3);
      this.imagenes.push(imagen4);
    }

    const isoString = this.addForm.value.fecha.toISOString();
    const formattedDate = isoString.slice(0, 10);
    this.loading = true;
    if(!this.addForm.value.balCliente){

    }

    const viajeToAdd: ViajeAdd = {
      fecha: formattedDate,
      noGuiaRemision: this.addForm.value.noGuiaRemision,
      guiaEdcotrans: this.addForm.value.guiaEdcotrans,
      guiaTerceros: this.addForm.value.guiaTerceros,
      tracto: this.addForm.value.tracto,
      tolva: this.addForm.value.tolva,
      conductor: this.addForm.value.conductor,
      ticket: this.addForm.value.ticket,
      pesoBruto: this.addForm.value.pesoBruto,
      tara: this.addForm.value.tara,
      pesoNeto: parseFloat(parseFloat(this.addForm.value.pesoNeto).toFixed(2)),
      balCliente: this.addForm.value.balCliente??0.0,
      operativo: this.addForm.value.operativo,
      observacion: this.addForm.value.observacion,
      guiaImages: this.imagenes,
    }


    this.viajesService.create(viajeToAdd).subscribe(data => {
        localStorage.setItem("idViaje",String(data.id));
        this.router.navigate(['/viajes']);
        this.startLoading();
      },
      (error) => {
      this.errorMessageService.showError(error.message);
        this.stopLoading();
        //this.resetForm();
      },)
  }

  async compressImage(imageDataURL: string, targetSizeKB: number = 150): Promise<string> {
    const targetSizeBytes = targetSizeKB * 1024;

    return new Promise((resolve) => {
      const originalImage = new Image();
      originalImage.src = imageDataURL;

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
    });
  }





  //Selección imagenes
  async primeraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file1 = inputElement?.files?.[0] || null;

    if (this.file1) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file1);
      reader.onload = async () => {
        const imageDataURL = reader.result as string;
        this.primeraImagen = await this.compressImage(imageDataURL, 150);

        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'GR');
        const imgAux: Image = {
          url: this.primeraImagen,
          tipo_guia: 'GR',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
      }
    }
  }

  async segundaImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file2 = inputElement?.files?.[0] || null;

    if (this.file2) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file2);
      reader.onload = async () => {
        const imageDataURL = reader.result as string;
        this.segundaImagen = await this.compressImage(imageDataURL, 150);

        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'GT');
        const imgAux: Image = {
          url: this.segundaImagen,
          tipo_guia: 'GT',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
      }
    }
  }

  async terceraImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file3 = inputElement?.files?.[0] || null;

    if (this.file3) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file3);
      reader.onload = async () => {
        const imageDataURL = reader.result as string;
        this.terceraImagen = await this.compressImage(imageDataURL, 150);

        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'TP');
        const imgAux: Image = {
          url: this.terceraImagen,
          tipo_guia: 'TP',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
      }
    }
  }

  async cuartaImagenSeleccionada(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.file4 = inputElement?.files?.[0] || null;

    if (this.file4) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file4);
      reader.onload = async () => {
        const imageDataURL = reader.result as string;
        this.cuartaImagen = await this.compressImage(imageDataURL, 150);

        const imgIndex = this.imagenes.findIndex(img => img.tipo_guia === 'TC');
        const imgAux: Image = {
          url: this.cuartaImagen,
          tipo_guia: 'TC',
        }

        if (typeof imgIndex !== 'undefined' && imgIndex !== -1) {
          this.imagenes[imgIndex] = imgAux;
        } else {
          this.imagenes?.push(imgAux);
        }
      }
    }
  }


  updateDependentFields() {
    const pesoBruto = this.addForm.get('pesoBruto')?.value ?? 0;
    const tara = this.addForm.get('tara')?.value ?? 0;
    const pesoNeto = parseFloat((pesoBruto - tara).toFixed(2));
    this.addForm.get('pesoNeto')?.setValue(pesoNeto);
  }

  aMayusculas(inputElement: HTMLInputElement) {
    inputElement.value =  inputElement.value.toUpperCase();
  }

  resetForm (){
    this.addForm.reset();
  }
  startLoading() {
    this.isLoading = true;
  }
  stopLoading() {
    this.isLoading = false;
  }


}
