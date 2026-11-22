export interface ProdutoDados {
  readonly id_produto: number | string;
  readonly nome_produto: string;
  readonly preco: number | string;
  readonly estoque: number | string;
  readonly nome_categoria?: string | null;
}
