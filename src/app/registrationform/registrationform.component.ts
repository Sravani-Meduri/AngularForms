import { Component } from '@angular/core';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-registrationform',
  templateUrl: './registrationform.component.html',
  styleUrls: ['./registrationform.component.css']
})
export class RegistrationformComponent {
DetailsAboutStudent(studentname:NgModel, studentemail:NgModel){
  console.log(studentname, studentemail);

  console.log(studentname.touched);
  console.log(studentemail.errors)
}
}
