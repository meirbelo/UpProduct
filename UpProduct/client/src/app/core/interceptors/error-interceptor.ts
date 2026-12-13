
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {

      switch (error.status) {
        case 400:
          console.error('Erreur 400 : Requête incorrecte');
          break;

        case 401:
          console.error('Erreur 401 : Non authentifié');
          break;

        case 403:
          console.error('Erreur 403 : Accès interdit');
          break;

        case 404:
          console.error('Erreur 404 : Ressource introuvable');
          break;

        case 500:
          console.error('Erreur 500 : Erreur serveur');
          break;

        default:
          console.error('Erreur HTTP :', error.message);
      }

      return throwError(() => error);
    })
  );
};
