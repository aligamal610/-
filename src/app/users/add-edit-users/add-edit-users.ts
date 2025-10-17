import { Component, Inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-edit-users',
  standalone: false,
  templateUrl: './add-edit-users.html',
  styleUrls: ['./add-edit-users.css'] // ← جمع
})
export class AddEditUser {

  @ViewChild('userForm') userForm!: NgForm;

  // القيم الافتراضية عند الإضافة
  userObject: any = { firstName: '', lastName: '', email: '', role: 'user' };

  constructor(
    public dialog: MatDialogRef<AddEditUser>,             // ← النوع الصحيح
    @Inject(MAT_DIALOG_DATA) public data?: any
  ) {
    if (data) {
      this.userObject = { ...data }; // عند التعديل
    }
  }

  SaveUserData() {
    const user: any = this.userForm.value;
    if (this.data) {
      user.id = this.data.id; // لازم الـ id عند التعديل
    }
    this.dialog.close(user);
  }
}
