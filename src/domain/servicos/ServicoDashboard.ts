import ErroDeValidacao from "../erros/ErroDeValidacao";
import type Produto from "../entidades/Produto";
import Indicador from "../indicadores/Indicador";
import type { ProdutoDados } from "../tipos/ProdutoDados";
import ProdutoEntidade from "../entidades/Produto";

type IndicadoresDashboard = {
  readonly estoqueTotal: Indicador<Produto>;
  readonly valorEstoque: Indicador<Produto>;
  readonly quantidadeCriticos: Indicador<Produto>;
};

export default class ServicoDashboard {
  readonly #produtos: readonly Produto[];
  readonly #indicadores: IndicadoresDashboard;

  constructor(dados: readonly ProdutoDados[], indicadores: IndicadoresDashboard) {
    const produtos: Produto[] = [];

    for (const dado of dados) {
      try {
        produtos.push(ProdutoEntidade.criar(dado));
      } catch (erro: unknown) {
        if (erro instanceof ErroDeValidacao) continue;
        throw erro;
      }
    }

    this.#produtos = produtos;
    this.#indicadores = indicadores;
  }

  get estoqueTotal(): number {
    return this.#indicadores.estoqueTotal.calcular(this.#produtos);
  }

  get valorEstoque(): number {
    return this.#indicadores.valorEstoque.calcular(this.#produtos);
  }

  get quantidadeCriticos(): number {
    return this.#indicadores.quantidadeCriticos.calcular(this.#produtos);
  }

  get produtosCriticos(): Produto[] {
    return this.#produtos.filter((produto) => produto.estaCritico());
  }

  get produtoDestaque(): Produto | null {
    let destaque: Produto | null = null;

    for (const produto of this.#produtos) {
      if (!destaque || produto.valorEmEstoque() > destaque.valorEmEstoque()) {
        destaque = produto;
      }
    }

    return destaque;
  }
}
