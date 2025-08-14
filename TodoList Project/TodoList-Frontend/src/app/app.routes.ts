import { Routes } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { CreateTaskComponent } from './create-task/create-task.component';
import { GetTaskComponent } from './get-task/get-task.component';
import { UpdateTaskComponent } from './update-task/update-task.component';
import { DeleteTaskComponent } from './delete-task/delete-task.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path:'home',component:HomeComponent},
    {path:'create-task',component:CreateTaskComponent},
    {path:'get-task',component:GetTaskComponent},
    {path:'update-task/:id',component:UpdateTaskComponent},
    {path:'del-task/:id',component:DeleteTaskComponent},

    {path: '', redirectTo: '/home', pathMatch: 'full' },
    {path: '**', redirectTo: '/home'}
];
