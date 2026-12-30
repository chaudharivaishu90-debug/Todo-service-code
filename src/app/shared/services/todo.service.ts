import { Injectable } from '@angular/core';
import { Itodo } from '../model/todointerface';
import { Subject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todoArr:Itodo[]=[
    {
      id:"111",
    TodoItem:"Typescript",
    Iscompleted:false

    },
    {
      id:"112",
    TodoItem:"MongoDb",
    Iscompleted:true

    },
    {
      id:"111",
    TodoItem:"Css3",
    Iscompleted:false

    }
  ]
  
  constructor() { }


  //get
  Fetchalldata(){
    return this.todoArr;
  }
//subject
// private Todoaddsub=new Subject<Itodo>();

  //create
  CreateData(todo:Itodo){
    this.todoArr.push(todo);
    // this.Todoaddsub.next(todo)
    
  }

  //delete
RemoveTodos(id:string){
  const index = this.todoArr.findIndex(t => t.id === id);
  this.todoArr.splice(index,1)
}

//update

// subject
Editsubject$:Subject<Itodo>=new Subject<Itodo>();
Updatetodo(updateobj:Itodo){
  let index= this.todoArr.findIndex(t=>t.id===updateobj.id)
  this.todoArr[index]=updateobj

}

  
}
