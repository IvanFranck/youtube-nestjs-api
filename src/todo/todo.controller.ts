import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { TodoService } from './todo.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  // récupérer toutes les tâches
  @Get()
  getAll() {
    return this.todoService.getAll();
  }

  // /todo/2
  @Get(':id')
  getTodById(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.getTodoById(id);
  }

  @Post()
  create(@Body() todo: CreateTodoDto) {
    return this.todoService.createTodo(todo);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() todo: UpdateTodoDto) {
    return this.todoService.updateTodo(todo, id);
  }

  @Delete(':id')
  deleteTodo(@Param('id', ParseIntPipe) id: number) {
    return this.todoService.deleteTodo(id);
  }
}
