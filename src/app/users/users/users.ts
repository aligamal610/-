import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserService } from '../services/users-service';
import { AddEditUser } from '../add-edit-users/add-edit-users';


@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {

  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'role', 'actions'];
  userList: any[] = [];

  constructor(public userService: UserService, public dialog: MatDialog) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  // Get All Users
  getAllUsers() {
    this.userService.GetAllUsers().subscribe(response => {
      this.userList = response as any[];
    });
  }

  deleteUser(userId: string) {
    this.userService.DeleteUser(userId).subscribe(() => {
      this.getAllUsers();
    });
  }

  AddUser() {
    const dialogRef = this.dialog.open(AddEditUser, { width: '80%', height: '60%' });

    dialogRef.afterClosed().subscribe(response => {
      if (response) {
        this.userService.AddUser(response).subscribe(() => {
          this.getAllUsers();
        });
      }
    });
  }

  editUser(user: any) {
    const dialogRef = this.dialog.open(AddEditUser, { data: user, width: '80%', height: '60%' });

    dialogRef.afterClosed().subscribe(response => {
      if (response) {
        this.userService.EditUser(response).subscribe(() => {
          this.getAllUsers();
        });
      }
    });
  }
}
