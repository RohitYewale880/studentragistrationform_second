import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'studentragistrationform_second';
  @ViewChild('studentForm') studentForm! : NgForm

  onSubmit(){
    if(this.studentForm.invalid){
      this.studentForm.control.markAllAsTouched()
    }else{
      let getconfirm = confirm(`form is valide save it....`)
      if(getconfirm){
        this.studentForm.reset()
      }
    }
  }
}
