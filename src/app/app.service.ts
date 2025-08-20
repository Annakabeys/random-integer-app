import { Injectable } from '@angular/core'
import { HttpClient, HttpHeaders } from '@angular/common/http'
import { Observable } from 'rxjs'
import { RandomInteger } from './models/random-integer.model'
import { environment } from '../environments/environment.development'

@Injectable({
  providedIn: 'root'
})

export class RandomService {
  private httpOptions = {
    headers: new HttpHeaders({
      Authorization: `Token ${environment.apiToken}`,
      'Content-Type': 'application/json'
    })
  }

  constructor(private http: HttpClient) {}

  getNumbers(limit = 10, offset = 0): Observable<RandomInteger[]> {
    return this.http.get<RandomInteger[]>(`/api/randominteger/?limit=${limit}&offset=${offset}`, this.httpOptions)
  }

  generateNumber(): Observable<any> {
    return this.http.get(`/api/randominteger/generate/`, this.httpOptions)
  }
}
