import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import {AuthService} from "../../security/services/auth.service";

@Directive({
  selector: '[appRoles]'
})
export class RolesDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}

  @Input() set appRoles(roles: string[]) {
    const userRole = this.getUserRole();
    if (roles.includes(<string>userRole) && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!roles.includes(<string>userRole) && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }

  getUserRole() {
    let currentUser = this.authService.getCurrentUser();
    return currentUser ? currentUser.rol : null;
  }
}
