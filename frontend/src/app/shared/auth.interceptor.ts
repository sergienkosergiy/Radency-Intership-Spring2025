import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const stored = localStorage.getItem('auth');
  const access = stored ? JSON.parse(stored).accessToken : null;
  if (access) {
    req = req.clone({ setHeaders: { authorization: `Bearer ${access}` } });
  }
  return next(req);
};
