import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { UserInterface } from '../interfaces/userinterface';
import { enviroments } from '../../enviroments/enironments';
import { UserRequestInterface } from '../interfaces/user-request.interface';

@Injectable({
  providedIn: 'root'
})
export class UserManagementService {

  test:string = 'snorhkalutyun';
  
  constructor(private http: HttpClient) { }

  public getUsers(): Observable<Array<UserInterface>> {

    return this.http.get<UserRequestInterface>(enviroments.backandUrl + 'users')
    .pipe(map((data: UserRequestInterface) => {
      return data.users
    }))
    
  }
}
