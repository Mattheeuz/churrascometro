import { Component } from '@angular/core';
import { ScrollService } from '../../shared/services/scroll.service';
import { ChurrascometroService } from '../../shared/services/churrascometro.service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepperModule } from '@angular/material/stepper';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs';
@Component({
  selector: 'app-calcular-churras',
  standalone: true,
  imports: [CommonModule,MatButtonModule, MatIconModule, ReactiveFormsModule, MatFormFieldModule, MatCheckboxModule, MatStepperModule, MatInputModule, MatProgressSpinnerModule],
  templateUrl: './calcular-churras.component.html',
  styleUrl: './calcular-churras.component.scss'
})
export class CalcularChurrasComponent {

  formPessoas!: FormGroup;
  formCarnes!: FormGroup;
  formBebidas!: FormGroup;

  loading = false;
  exibirResultados = false;

  pessoasLista = [
    {value: 'adulto', label: 'Adulto'},
    {value:'criana', label: 'Crianca'}
  ]

  carneLista = [
  {value:'picanha', label: 'Picanha'},
  {value: 'costela', label: 'Costela'},
  {value:'linguica', label:'Linguiça'},
  {value:'frango', label:'Frango'}

  ]

  bebidaLista = [
    {value:'cerveja', label: 'Cerveja'},
    {value:'suco', label: 'Suco'},
    {value:'agua', label: 'Agua'},
    {value:'refrigerante', label: 'Refrigerante'},
  ]

//Calculo preço comida
  preco_picanha= 0;
  preco_costela = 0;

  consumo_adulto_picanha = 0;
  consumo_crianca_picanha = 0;
  consumo_adulto_costela = 0;
  consumo_crianca_costela = 0;

  adultos_total = 0;
  criancas_total = 0;

  valor_total_costela = 0;
  valor_total_picanha = 0;
  valor_total_churrasco = 0;
  valor_total = 0;

  


  constructor(private scrollService: ScrollService,
    private churrasmetroService: ChurrascometroService,
    private fb: FormBuilder
  )
  {
    this.formPessoas = this.fb.group({
      adultos: [0,[Validators.required, Validators.min(1)]],
      criancas: [0]
    });
    this.formCarnes = this.fb.group({
      picanha: [null],
      costela: [null],
      linguica: [null],
      frango: [null],

    })
    this.formBebidas = this.fb.group({
      cerveja: new FormControl(null),
      refrigerante: new FormControl(null),
      agua: new FormControl(null),
      suco: new FormControl(null)
    });
  }




  ngOnInit(): void {
    this.churrasmetroService.getCarnes().pipe(
      map(carnes => {
        carnes.forEach(carne => {
          switch (carne.nome) {
            case 'picanha':
              this.preco_picanha = carne.preco_kg;
              this.consumo_adulto_picanha = carne.consumo_medio_adulto_g;
              this.consumo_crianca_picanha = carne.consumo_medio_crianca_g;
            break;
            case 'costela':
              this.preco_costela= carne.preco_kg;
              this.consumo_adulto_costela= carne.consumo_medio_adulto_g;
              this.consumo_crianca_costela = carne.consumo_medio_crianca_g;
            break;
            case 'linguica':
            break;
            case 'frango':
            break;
          }
        });
      })
    ).subscribe();


  }

  calcularPreco(): void {
    if (this.formPessoas.valid && this.formCarnes.valid){
      this.loading = true;

      const formPessoasValues = this.formPessoas.value;
      const formCarnesValues = this.formCarnes.value;
      const formBebidasValues = this.formBebidas.value;

      const adultos = formPessoasValues.adultos;
      const criancas = formPessoasValues.criancas;
      const picanha = formCarnesValues.picanha;
      const cerveja = formBebidasValues.cerveja;
      const costela = formCarnesValues.costela;

      if(adultos) {
        this.adultos_total = adultos;
      }
      if (criancas) {
        this.criancas_total = criancas;
      }
      if (picanha) {
        const consumo = (adultos * this.consumo_adulto_picanha) + (criancas * this.consumo_crianca_picanha);
        this.valor_total_picanha = consumo / 1000 * this.preco_picanha;
      }
      if (costela) {
        const consumo = (adultos * this.consumo_adulto_costela) + (criancas * this.consumo_crianca_costela);
        this.valor_total_costela = consumo / 1000 * this.preco_costela;
      }

      this.valor_total = this.valor_total_picanha;
      //his.valor_total = this.valor_total_costela;

      setTimeout(() => {
        this.loading = false;
        this.exibirResultados = true;
      }, 2000);

    }
  }

  rolarParaTopo(id:string){
    this.scrollService.scrollToTop(id);

  }


}
