import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodo } from '../../model/todointerface';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  TodoArr: Array<Itodo> = [];

  constructor(
    private _TodoService: TodoService,
    private _matdialog: MatDialog,
    private _snackBar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.getAlldata();
  }

  getAlldata(): void {
    this.TodoArr = this._TodoService.Fetchalldata();
  }


  Onedit(todo:Itodo){
    this._TodoService.Editsubject$.next(todo)

  }

  RemoveTodos(id: string): void {

    const config = new MatDialogConfig();

    config.width = '400px';
    config.disableClose = true;

    const dialogRef = this._matdialog.open(GetconfirmComponent, config);

    dialogRef.afterClosed().subscribe((res) => {

      if (res) {
        this._TodoService.RemoveTodos(id);
        this.getAlldata();
        this._snackBar.success(`todo Rmove with id ${id} sucsessfully`)

      }

    });
  }
}