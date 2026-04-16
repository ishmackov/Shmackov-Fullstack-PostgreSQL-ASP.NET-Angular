import { Component, OnInit, OnDestroy, ViewChild, AfterViewInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Subject, takeUntil } from 'rxjs';
import { MaterialModule } from '../../../../shared/material/material.module';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  templateUrl: './user-table.component.html',
  styleUrls: ['./user-table.component.css']
})
export class UserTableComponent implements OnInit, AfterViewInit, OnDestroy {
  displayedColumns: string[] = ['id', 'name', 'phoneNumber', 'dateOfBirth', 'points'];
  dataSource = new MatTableDataSource<User>([]);
  
  isLoading = true;
  errorMessage: string | null = null;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  
  private destroy$ = new Subject<void>();

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    console.log('🎯 Компонент инициализирован');
    this.loadData();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadData(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.cdr.detectChanges();
    
    this.userService.loadUsers();
    
    this.userService.users$
      .pipe(takeUntil(this.destroy$))
      .subscribe(users => {
        this.ngZone.run(() => {
          this.dataSource.data = users;
          this.isLoading = false;
          this.errorMessage = null;
          this.cdr.detectChanges();
        });
      });
    
    this.userService.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe(error => {
        this.ngZone.run(() => {
          this.errorMessage = error;
          this.isLoading = false;
          this.cdr.detectChanges();
        });
      });
  }

  onRetry(): void {
    this.loadData();
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}