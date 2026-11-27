

### 27) História em Quadrinhos (HQ)
* **Atributos e Tipos**:
  * `int` **idHq** (Identificador na coleção)
  * `string` **tituloPrincipal** (Nome do herói ou arco)
  * `string` **editora** (Ex: Marvel, DC, Image)
  * `int` **numeroEdicao** (Volume ou fascículo)
  * `float` **notaConservacao** (Nota de 1.0 a 10.0 baseada em órgãos de classificação)
  * 'float` **precoHq** (preço do Hq)  
* **Requisitos Extras**:
  * **Pesquisa**: Buscar edições específicas pelo **tituloPrincipal**.
  * **Filtro**: Exibir apenas quadrinhos em estado "Mint/Near Mint" (**notaConservacao >= 9.0**).
  * **Ordenação**: Ordenar pelo **numeroEdicao** em ordem **crescente**, organizando a leitura cronologicamente.
  * **Cálculo**: Mostrar a **Média de Conservação** de toda a biblioteca cadastrada.
