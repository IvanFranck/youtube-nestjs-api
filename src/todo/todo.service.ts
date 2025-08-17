import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.model';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  private todos: Todo[] = [];
  private currentId = 1;

  getAll() {
    return this.todos;
  }

  getTodoById(id: number) {
    const todo = this.todos.find((t) => t.id === id);

    if (!todo) {
      throw new NotFoundException(`la tâche avec l'id ${id} n'existe pas`);
    }

    return todo;
  }

  createTodo(todo: CreateTodoDto) {
    const date = new Date();
    const newTodo: Todo = {
      id: this.currentId++,
      ...todo,
      completed: false,
      createdAt: date,
      updatedAt: date,
    };

    this.todos.push(newTodo);

    return newTodo;
  }

  updateTodo(todo: UpdateTodoDto, id: number) {
    const todoIndex = this.todos.findIndex((t) => t.id === id);

    if (todoIndex === -1) {
      throw new NotFoundException(`la tâche avec l'id ${id} n'existe pas`);
    }

    const updateDto: Todo = {
      ...this.todos[todoIndex],
      ...todo,
      updatedAt: new Date(),
    };

    this.todos[todoIndex] = updateDto;

    return updateDto;
  }

  deleteTodo(id: number) {
    const todoIndex = this.todos.findIndex((t) => t.id === id);

    if (todoIndex === -1) {
      throw new NotFoundException(`la tâche avec l'id ${id} n'existe pas`);
    }

    this.todos.splice(todoIndex, 1);

    return `la tâche avec l'id ${id} a bien été supprimée`;
  }
}
