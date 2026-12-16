import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient)
  myHeaders: object = {
    headers: {
      AUTHORIZATION: `Bearer ${localStorage.getItem('socialToken')}`,
    }
  }
  getAllPosts(): Observable<any> {
    return this.httpClient.get('${environment.base_url}/posts',this.myHeaders)
  }
  creatPost(data:object): Observable<any> {
    return this.httpClient.post('${environment.base_url}/posts', data, this.myHeaders)
  }
  getSinglePost(): Observable<any> {
    return this.httpClient.get('${environment.base_url}/posts', this.myHeaders)
  }
  updatePost(): Observable<any> {
    return this.httpClient.get('${environment.base_url}/posts', this.myHeaders)
  }
  deletePost(): Observable<any> {
    return this.httpClient.get('${environment.base_url}/posts', this.myHeaders)
  }

}
