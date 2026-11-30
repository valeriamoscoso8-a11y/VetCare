import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './registro/registro.component';
@NgModule({ declarations: [LoginComponent, RegistroComponent], imports: [SharedModule, AuthRoutingModule] })
export class AuthModule {}
