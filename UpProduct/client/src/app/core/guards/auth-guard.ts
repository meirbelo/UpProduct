import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const isAuthenticated = false;

  if(!isAuthenticated) {
   return inject(Router).createUrlTree(['/login'])
  };
  return true;
}


