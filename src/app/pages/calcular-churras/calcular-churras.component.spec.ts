import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalcularChurrasComponent } from './calcular-churras.component';

describe('CalcularChurrasComponent', () => {
  let component: CalcularChurrasComponent;
  let fixture: ComponentFixture<CalcularChurrasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalcularChurrasComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CalcularChurrasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
