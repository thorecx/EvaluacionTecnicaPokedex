import { Component, inject, Input, signal } from '@angular/core';
import { MAX_POKEMON_BY_PAGE } from '../../../const';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {

  @Input() totalItems!: number;

  numPages = signal(0);
  maxPagesShow = signal(10);
  minPagesShow = signal(1);
  currentPage = signal(1);

   allPages = signal<number[]>([]);

   router = inject(Router);
   activatedRoute = inject(ActivatedRoute);

   get pages():number[]{
    return this.allPages().filter(page => page <= this.maxPagesShow() && page >= this.minPagesShow());
   }

   updatePagesRange(){
     if(this.minPagesShow()+9 < this.numPages()){
       this.minPagesShow.set(this.currentPage());
       this.maxPagesShow.set(this.minPagesShow()+9);
     }
     this.router.navigateByUrl(`/?page=${this.currentPage()}`)
   }

   changeCurrentPage(numPage:number){
    this.currentPage.set(numPage);
    this.updatePagesRange();
   }

   next(){
    if(this.currentPage() < this.numPages())
      this.currentPage.update(value => (value+1));
    this.updatePagesRange();
   }

    back(){
    if(this.currentPage() > 1)
      this.currentPage.update(value => (value-1));
    this.updatePagesRange();
   }




  ngOnInit(){
    this.numPages.set(Math.trunc(this.totalItems/MAX_POKEMON_BY_PAGE) + this.totalItems%MAX_POKEMON_BY_PAGE);
    this.allPages.set(Array.from({length: this.numPages()}, (_, index) => index + 1));
    const page = Number(this.activatedRoute.snapshot.queryParamMap.get('page'));
          this.currentPage.set(page>0?page:1);
          this.updatePagesRange();
  }



}
