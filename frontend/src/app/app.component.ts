import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, PieController, ArcElement, Tooltip, Legend } from 'chart.js';
import { Movimentacao } from './models/movimentacao';
import { MovimentacaoService } from './services/movimentacao.service';

Chart.register(PieController, ArcElement, Tooltip, Legend);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe, DatePipe, BaseChartDirective],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private service = inject(MovimentacaoService);
  movimentacoes: Movimentacao[] = [];
  categorias = ['Salário', 'Alimentação', 'Transporte', 'Moradia', 'Lazer', 'Saúde', 'Educação', 'Outros'];
  filtroTipo = '';
  filtroCategoria = '';
  editandoId: string | null = null;
  mensagemErro = '';

  formulario: Movimentacao = this.novoFormulario();

  chartData = {
    labels: [] as string[],
    datasets: [{ data: [] as number[], label: 'Despesas por categoria' }]
  };
  chartOptions = { responsive: true, plugins: { legend: { position: 'bottom' as const } } };

  ngOnInit(): void { this.carregar(); }

  novoFormulario(): Movimentacao {
    return { descricao: '', tipo: 'despesa', categoria: 'Alimentação', valor: 0, data: new Date().toISOString().slice(0, 10) };
  }

  carregar(): void {
    this.service.listar(this.filtroTipo, this.filtroCategoria).subscribe({
      next: dados => { this.movimentacoes = dados; this.atualizarGrafico(); this.mensagemErro = ''; },
      error: () => this.mensagemErro = 'Não foi possível acessar a API. Verifique se o backend está ligado.'
    });
  }

  get receitas(): number {
    return this.movimentacoes.filter(m => m.tipo === 'receita').reduce((soma, m) => soma + Number(m.valor), 0);
  }
  get despesas(): number {
    return this.movimentacoes.filter(m => m.tipo === 'despesa').reduce((soma, m) => soma + Number(m.valor), 0);
  }
  get saldo(): number { return this.receitas - this.despesas; }

  salvar(): void {
    if (!this.formulario.descricao.trim() || !this.formulario.categoria || this.formulario.valor <= 0 || !this.formulario.data) {
      this.mensagemErro = 'Preencha todos os campos e informe um valor maior que zero.';
      return;
    }
    const requisicao = this.editandoId
      ? this.service.atualizar(this.editandoId, this.formulario)
      : this.service.criar(this.formulario);
    requisicao.subscribe({
      next: () => { this.cancelarEdicao(); this.carregar(); },
      error: resposta => this.mensagemErro = resposta.error?.erro || 'Erro ao salvar movimentação.'
    });
  }

  editar(item: Movimentacao): void {
    this.editandoId = item._id || null;
    this.formulario = { ...item, data: item.data.slice(0, 10) };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  excluir(item: Movimentacao): void {
    if (!item._id || !confirm(`Deseja excluir "${item.descricao}"?`)) return;
    this.service.excluir(item._id).subscribe({
      next: () => this.carregar(),
      error: () => this.mensagemErro = 'Não foi possível excluir a movimentação.'
    });
  }

  cancelarEdicao(): void {
    this.editandoId = null;
    this.formulario = this.novoFormulario();
    this.mensagemErro = '';
  }

  atualizarGrafico(): void {
    const totais = new Map<string, number>();
    this.movimentacoes.filter(m => m.tipo === 'despesa').forEach(m => {
      totais.set(m.categoria, (totais.get(m.categoria) || 0) + Number(m.valor));
    });
    this.chartData = {
      labels: Array.from(totais.keys()),
      datasets: [{ data: Array.from(totais.values()), label: 'Despesas por categoria' }]
    };
  }
}
