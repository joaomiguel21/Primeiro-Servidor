const express = require('express');
// Criação de uma cópia do framework express.

const app = express();
// Criaçãode uma constante e atribuindo a ela uma lista de argumentos vazia. O objeto vai conter a API do framework express.

const port = 3000;
// Criação da constante "port" onde tem o valor "3000" atribuido a ela. Valor esse que é um inteiro.

app.get('/', (req, res) => { res.send('Olá, Mundo do Back-end! Testando pra saber se é o que deu certo.'); });
// No caso acima temos uma mensagem enviada para o servidor, que está dentro de uma função de requisição e resposta. Que por sua vez está dentro de uma função que acessa a rota. Tudo isso puxando da constante "app" que contem a API do express 

// app.get('/') => Serve para quando alguém uer acessar a rota raiz.
// req => Serve para fazer uma requisição, como dados do cliente por exemplo.
// Res => Serve para responder a algo, basicamente o que vamos enviar de volta.
// res.send() => Serve para enviar a mensagem para o navegador.



app.listen(port, () => {console.log('Servidor rodando em http://localhost:${port}'); });
// Vai iniciar o servidor na porta onde o valor está atribuido a constante "port", e vai imprimir o comentrario de "console.log". Enquato ".listen" serve para escutar a porta, ou o que for atribuido para poder retornar o link.