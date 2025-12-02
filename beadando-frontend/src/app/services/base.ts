import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
export abstract class Base {
  protected apiBase = environment.apiUrl;
  constructor(protected http: HttpClient) {}
}
