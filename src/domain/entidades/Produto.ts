import ErroDeValidacao from "../erros/ErroDeValidacao";
import type { ProdutoDados } from "../tipos/ProdutoDados";
import Entidade from "./Entidade";

export default class Produto extends Entidade {
  #nome: string;
  #preco: number;
  #estoque = 0;
  #categoria: string;

  private constructor(
    id: number | string,
    nome: string,
    preco: number | string,
    estoque: number | string,
    categoria: string,
  ) {
    super(id);

    if (typeof nome !== "string" || nome.trim().length === 0) {
      throw new ErroDeValidacao("nome_produto", "O nome do produto não pode ficar vazio.");
    }

    const precoNumerico = Number(preco);
    if (!Number.isFinite(precoNumerico) || precoNumerico < 0) {
      throw new ErroDeValidacao("preco", "O preço deve ser um número finito maior ou igual a zero.");
    }

    this.#nome = nome;
    this.#preco = precoNumerico;
    this.#categoria = categoria;
    this.estoque = estoque;
  }

  static criar(dados: ProdutoDados): Produto {
    if (typeof dados !== "object" || dados === null) {
      throw new ErroDeValidacao("dados", "Os dados do produto são inválidos.");
    }

    return new Produto(
      dados.id_produto,
      dados.nome_produto,
      dados.preco,
      dados.estoque,
      typeof dados.nome_categoria === "string" ? dados.nome_categoria : "",
    );
  }

  get nome(): string {
    return this.#nome;
  }

  get preco(): number {
    return this.#preco;
  }

  get estoque(): number {
    return this.#estoque;
  }

  set estoque(estoque: number | string) {
    const estoqueNumerico = Number(estoque);
    if (!Number.isInteger(estoqueNumerico) || estoqueNumerico < 0) {
      throw new ErroDeValidacao("estoque", "O estoque deve ser um inteiro maior ou igual a zero.");
    }
    this.#estoque = estoqueNumerico;
  }

  get categoria(): string {
    return this.#categoria;
  }

  valorEmEstoque(): number {
    return this.#preco * this.#estoque;
  }

  estaCritico(limite = 5): boolean {
    return this.#estoque <= limite;
  }

  override descrever(): string {
    return `${this.#nome} (${this.#categoria})`;
  }
}
