import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonPreviewCard } from './pokemon-preview-card';

describe('PokemonPreviewCard', () => {
  let component: PokemonPreviewCard;
  let fixture: ComponentFixture<PokemonPreviewCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonPreviewCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemonPreviewCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
