// Importa a biblioteca Express e também o tipo Express
// O Express será utilizado para criar o servidor web
import express from "express";
import type { Express, Request, Response } from "express";
// importa a classe Player pro arquivo.ts
import { Player } from "./models/Player.js";

// Cria uma aplicação Express
// A função express() devolve um objeto que representa o servidor da aplicação
const app: Express = express();

// Middlware para garantir que o servidor entenda requisições com corpo em JSON
app.use(express.json());

// Define a porta onde o servidor ficará disponível
// Neste caso, o servidor poderá ser acessado pela porta 8081
const PORT: number = 8081;

//Intanciação de um jogador utilizando a classe Player
//Criamos (instanciamos) um novo jogador chamado "Hero" com 100 de saúde de level 5 a partir da class Player que foi importada do arquivo Player.ts 
let player1: Player = new Player("Hero", 100, 5);


//Rota GET para obter informações do jogador
//Quando o usuário acessar a rota "/player", o servidor respondera com os dados do jogador
//A função de callback recebe dois parâmetros: req (requisição) e res (resposta)
app.get("/player", (req: Request, res: Response) => {
    res.json({
        massage: "Informação do jogador",
        player:player1
    });
})

//Rota POST para jogador atacar quando o usuário acessar a rota "/player/attack", o servidor chamará o método attack() do jogador
//é utilizada para enviar dados ou realizar ações que alteram o estado do servidor, como neste caso
//onde o jogador realiza uma ação (como acionar um comportamento de ataque), que é o método attack() do jogador.
// //a função de callback recebe dois parâmetros: req (requisição) e res (resposta)
app.post("/player/attack", (req: Request, res:Response) =>{
    const attackMessage = player1.attack(); //Chama o método de attack
    //Retorma uma resposta JSON com a maensagem do ataque 
    res.json({
        message: attackMessage,
    });
});

//Rota POST para jogador receber dano
//Quando o usuário acessar a rota "/player/attack", o servidor chamará o método attack() do jogador
//é utilizada para enviar dados ou realizar ações que alteram o estado do servidor, como neste caso
//onde o jogador realiza uma ação (como acionar um comportamento de ataque), que é o método attack() do jogador.
//a função de callback recebe dois parâmetros: req (requisição) e res (resposta)
app.post("/player/take-damage", (req: Request, res:Response) => {
    //Extrai o valor do dano da requisição
    const { damage } = req.body;
    //Chama o método takeDamege() do jogador
    const damageMassage = player1.takeDamage(damage);
    //Retorma uma resposta JSON com a maensagem do dano e o estado atual do jogador para o cliente que fez a requisição
    res.json({
        //Retorna a mensagem do dano recebido 
        action: damageMassage,
        //Retorna a saúde atual do jogador
        currentHealth: player1.health,
        //Retorna o nível atual do jogador 
        currentLevel: player1.level
    });
});

// Inicializa o servidor utilizando a porta definida
// O método listen() faz o servidor começar a "escutar" requisições HTTP
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log("Rotas disponiveis:");
    console.log(`GET http://localhost:${PORT}/player - Obter informações do jogador`);
    console.log(`POST http://localhost:${PORT}/player/attack - Jogador realiza um ataque`);
    console.log(`POST http://localhost:${PORT}/player/take-damage - Jogador recebe dano`);
});
