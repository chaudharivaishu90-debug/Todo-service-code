import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Itodo } from '../../model/todointerface';
import { TodoService } from '../../services/todo.service';
import { SnackbarService } from '../../services/snackbar.service';
@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
Loginform!:FormGroup;
IsinEdirmode:boolean=false;
edittodo!:Itodo;
  constructor(private todoservice:TodoService,
    private  Snackbar:SnackbarService
  ) { }


  ngOnInit(): void {
    this.CreateForm()
    this.todoservice.Editsubject$
    .subscribe(todo=>{
      this.edittodo=todo
      if(this.edittodo){
        this.IsinEdirmode=true
        this.Loginform.patchValue(this.edittodo)
      }
    })
  }

  CreateForm(){
    this.Loginform=new FormGroup({
      TodoItem:new FormControl(null,Validators.required),
      Iscompleted:new FormControl(null,Validators.required)

    })
  }


    get control(){
    return this.Loginform.controls
    }

    //create
    Addtodo(){
      if(this.Loginform.invalid){
        this.Loginform.markAllAsTouched()
      }else{
        let newobj:Itodo={
          ...this.Loginform.value,
          id:crypto.randomUUID()

        }
        this.todoservice.CreateData(newobj)
        this.Snackbar.success(`todo created sucsessfully`)
        this.Loginform.reset();

      }
    }




    //update
    Updatetodo(){
      if(this.Loginform.invalid){
        this.Loginform.markAllAsTouched();
      }else{
        let upobj:Itodo={
          ...this.Loginform.value,
          id:this.edittodo.id
        }
        this.todoservice.Updatetodo(upobj)
        this.Loginform.reset();
        this.IsinEdirmode=false;
        this.Snackbar.success(`The todo with id ${this.edittodo.id} is updated sucsesfully!!`)
      }

    }
}
