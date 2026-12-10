# Simulado de entrevista em português e inglês

Use o catálogo fictício deste projeto para ensaiar uma conversa de 20 minutos sobre desenvolvimento web e catálogo de dados. Reproduza suas próprias experiências nos campos entre colchetes.

| Minutos | Atividade |
| --- | --- |
| 0 a 2 | Separe uma história real de trabalho em equipe e deixe à mão a busca do catálogo que você praticou. |
| 2 a 14 | Leia uma pergunta de cada vez. Responda às duas primeiras em português e às demais em inglês. Mire em 45 a 60 segundos por resposta. |
| 14 a 18 | Leia os modelos. Escolha duas respostas para refazer com uma ação, um caso de teste ou um exemplo mais específico. |
| 18 a 20 | Pratique as duas perguntas para o gestor. |

## Perguntas

1. **Apresentação**\
   **PT** · Conte um pouco sobre você e por que você tem interesse nessa equipe.\
   **EN** · Tell me about yourself and why you’re interested in this team.
2. **Catálogo**\
   **PT** · Para que serve um catálogo de dados? Dê um exemplo de quem usaria.\
   **EN** · What does a data catalog do? Can you give an example of who would use it?
3. **JavaScript**\
   **PT** · Como a busca lida com espaços e maiúsculas? O que acontece se o termo for “financeiro”?\
   **EN** · How does your search handle spaces and uppercase letters? What happens if the term is “financeiro”?
4. **TypeScript**\
   **PT** · O que um tipo acrescenta à busca? O que acontece se você passar um número como termo?\
   **EN** · What does TypeScript add to your search function? What happens if you pass a number as the search term?
5. **Tela e serviço**\
   **PT** · O que acontece entre digitar “vendas” na interface e ver os resultados?\
   **EN** · What happens between typing “vendas” in the interface and seeing the results?
6. **Qualidade**\
   **PT** · Como você verificaria a busca com Jest e com TestCafe?\
   **EN** · How would you test the search with Jest and TestCafe?
7. **Colaboração**\
   **PT** · Conte sobre uma situação em que você ajudou um grupo a avançar. Qual foi sua contribuição?\
   **EN** · Tell me about a time you helped a team make progress. What was your contribution?

## Respostas-modelo em inglês

1. “I study [degree or subject]. In [a real project], I worked on [your contribution]. I’m refreshing my JavaScript and starting to learn TypeScript. I’m interested in this team because I’d like to understand how a search feature works from the interface to the service and tests.”
2. “A data catalog helps people find and understand data assets. For example, an analyst can look for a sales dataset and check its description and source before using it.”
3. “I trim the search term and convert both the term and the asset name to lowercase before comparing them. A search for ‘financeiro’ returns an empty list with these sample assets.”
4. “The search function expects a string and returns an array of assets. If I pass a number, TypeScript flags the call while I’m writing it. When a service receives data from an API, I still check that data at runtime.”
5. “The interface sends the search term to the Node.js service. The service filters the assets and sends the results back as JSON. The interface reads the response and shows either the results or an empty state.”
6. “With Jest, I’d run the search function with a known term and check which assets it returns. With TestCafe, I’d search in the browser and check that the expected asset is visible.”
7. “In [a real activity], our team needed to [goal]. I was responsible for [your part]. When [challenge] came up, I [specific action]. We checked the outcome by [how you verified it].”

## Confira sua resposta

- [ ] Dei um exemplo concreto de ativo e de quem usaria o catálogo.
- [ ] Consegui prever a saída de `"  VENDAS  "` e `"financeiro"` e explicar o código que gera cada resultado.
- [ ] Expliquei um teste da função e um teste da experiência no navegador.
- [ ] Contei uma história com minha ação e uma forma de verificar o resultado.
- [ ] Usei frases curtas em inglês. Quando precisei de tempo, disse *“Let me think for a moment.”*

## Perguntas para o gestor

- **PT** · Como seria uma primeira tarefa típica para uma pessoa estagiária na equipe?\
  **EN** · What would a typical first task look like for an intern on this team?
- **PT** · Como a equipe costuma colaborar para entregar e testar uma mudança no catálogo?\
  **EN** · How does the team work together to ship and test a change to the catalog?
