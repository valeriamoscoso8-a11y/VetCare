import { Component, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
@Component({ selector:'app-portal', templateUrl:'./portal.component.html', styleUrls:['./portal.component.scss'], standalone:false })
export class PortalComponent { readonly auth = inject(AuthService); }
