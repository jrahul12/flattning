import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FlatService {

  BASE_URL: string = environment.BASE_URL

  PROD_URL: string = `${this.BASE_URL}/?title=table`

  constructor(private _http: HttpClient) { }


  fetchProd(search: string) {
    return this._http.get<any>(`https://dummyjson.com/products/search?q=${search}`);
  }

}
