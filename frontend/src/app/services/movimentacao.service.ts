import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movimentacao } from '../models/movimentacao';

@Injectable({ providedIn: 'root' })
export class MovimentacaoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/movimentacoes';

  listar(tipo = '', categoria = ''): Observable<Movimentacao[]> {
    let params = new HttpParams();
    if (tipo) params = params.set('tipo', tipo);
    if (categoria) params = params.set('categoria', categoria);
    return this.http.get<Movimentacao[]>(this.apiUrl, { params });
  }

  criar(dados: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.apiUrl, dados);
  }

  atualizar(id: string, dados: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.apiUrl}/${id}`, dados);
  }

  excluir(id: string): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/${id}`);
  }
}
