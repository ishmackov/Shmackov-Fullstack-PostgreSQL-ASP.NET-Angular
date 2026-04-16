import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly endpoint = 'User';
  
  // Данные
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$ = this.usersSubject.asObservable();
  
  // Ошибки
  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  constructor(
    private apiService: ApiService,
    private ngZone: NgZone
  ) {}

  loadUsers(): void {
    console.log('🔄 Загрузка пользователей...');
    
    this.apiService.get<User[]>(this.endpoint)
      .subscribe({
        next: (users) => {
          console.log('✅ Получено пользователей:', users.length);
          
          // Запускаем в зоне Angular
          this.ngZone.run(() => {
            this.usersSubject.next(users);
            this.errorSubject.next(null);
          });
        },
        error: (error) => {
          console.error('❌ Ошибка:', error);
          
          this.ngZone.run(() => {
            this.errorSubject.next(error.message);
            this.usersSubject.next([]);
          });
        }
      });
  }

  refreshUsers(): void {
    this.loadUsers();
  }
}