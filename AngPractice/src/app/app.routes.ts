import { Routes } from '@angular/router';
import { TemplateformComponent } from './templateform/templateform.component';
import { ReactiveformComponent } from './reactiveform/reactiveform.component';
import { LinkedsignalComponent } from './linkedsignal/linkedsignal.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { UserComponent } from './user/user.component';
import { BuiltinpipeComponent } from './builtinpipe/builtinpipe.component';
import { ProfileComponent } from './profile/profile.component';
import { CRUDComponent } from './crud/crud.component';
import { AddUserComponent } from './add-user/add-user.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { ViewUserComponent } from './view-user/view-user.component';
import { ParentComponent } from './parent/parent.component';
import { ChildComponent } from './child/child.component';
import { StructuralDirectiveIfComponent } from './structural-directive-if/structural-directive-if.component';
import { StructuralDirectiveNgforComponent } from './structural-directive-ngfor/structural-directive-ngfor.component';
import { SwitcComponent } from './switc/switc.component';
import { NgClass } from '@angular/common';
import { NgclassComponent } from './ngclass/ngclass.component';
import { NgstyleComponent } from './ngstyle/ngstyle.component';

export const routes: Routes = [
  {path:'',component:UserComponent,pathMatch:"full"},
  {path:'td',component:TemplateformComponent},
  {path:'rf',component:ReactiveformComponent},
  {path:'linkedsignal',component:LinkedsignalComponent},
  {path:'pipes',component:BuiltinpipeComponent},
  {path:'profile',component:ProfileComponent},
  {path:'crud',component:CRUDComponent},
  {path:'adduser',component:AddUserComponent},
  {path:'updateuser',component:UpdateUserComponent},
  {path:'sharingdata',component:ParentComponent},
  {path:'ifdirective',component:StructuralDirectiveIfComponent},
  {path:'fordirective',component:StructuralDirectiveNgforComponent},
  {path:'switchdirective',component:SwitcComponent},
  {path:'ngclass',component:NgclassComponent},
  {path:'ngstyle',component:NgstyleComponent},
  {path:'sharechilddata',component:ChildComponent},
  {path:'viewuser',component:ViewUserComponent},
  {path:'**',component:PageNotFoundComponent}
];
