import { Component, OnInit } from '@angular/core';
import { FlatService } from './services/flat.service';
import { FormControl } from '@angular/forms';
import { debounceTime, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  prodArr: any[] = [];
  searchControl = new FormControl();

  constructor(private _prod: FlatService) { }

  ngOnInit(): void {

    this.searchControl.valueChanges
      .pipe(
        debounceTime(500),  
        switchMap(val => this._prod.fetchProd(val))
      )
      .subscribe(res => {
        this.prodArr = res.products;
      });

  }

}