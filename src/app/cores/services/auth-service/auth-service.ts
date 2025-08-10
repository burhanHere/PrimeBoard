import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RegisterDTO } from '../../models/register-dto';
import { UserDTO } from '../../models/user-dto';
import { JsonFakeApiUrls } from '../../constants/json-fake-api-urls';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private httpClient: HttpClient = inject(HttpClient);
  // If JsonFakeApiUrls is a constant object, import it directly and assign it without inject:
  private jsonFakeApiUrls: any;
  constructor() {
    this.jsonFakeApiUrls = JsonFakeApiUrls;
  }

  public register(resisterUser: RegisterDTO): Observable<any> {
    return this.httpClient.post<any>(this.jsonFakeApiUrls.user, resisterUser);
  }

  public getUserByEmail(email: string): Observable<UserDTO[]> {
    return this.httpClient.get<any>(
      `${this.jsonFakeApiUrls.user}/?email=${email}`
    );
  }
}
