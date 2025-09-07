# 🐾 Abrigo de Animais

Sistema para gerenciar adoção de animais baseado na compatibilidade entre os brinquedos que as pessoas possuem e as preferências dos animais.

## 📋 Descrição

Este projeto implementa um sistema de abrigo de animais que determina qual pessoa deve adotar cada animal com base nos brinquedos que possuem. O sistema considera as preferências de brinquedos de cada animal e a sequência de brinquedos das pessoas interessadas na adoção.

## 🏗️ Estrutura do Projeto

```
desafio-sheila31martins-2025/
├── src/
│   ├── abrigo-animais.js      # Classe principal do sistema
│   └── abrigo-animais.test.js # Testes unitários
├── package.json               # Configurações do projeto
├── jest.config.js            # Configurações do Jest
├── .gitignore                # Arquivos ignorados pelo Git
└── README.md                 # Este arquivo
```

## 📁 Configuração do .gitignore

O projeto inclui um arquivo `.gitignore` que ignora:

```gitignore
# Dependências
node_modules/

# Logs
*.log
npm-debug.log*

# Arquivos do sistema
.DS_Store
Thumbs.db

# Arquivos do editor
.vscode/
.idea/

# Cache
.npm
.cache/
```

## 🐕 Animais Disponíveis

O abrigo possui os seguintes animais e suas preferências de brinquedos:

- **Rex**: RATO, BOLA
- **Mimi**: BOLA, LASER
- **Fofo**: BOLA, RATO, LASER
- **Zero**: RATO, BOLA
- **Bola**: CAIXA, NOVELO
- **Bebe**: LASER, RATO, BOLA
- **Loco**: SKATE, RATO (animal especial)

## 🎾 Brinquedos Válidos

- RATO
- BOLA
- LASER
- CAIXA
- NOVELO
- SKATE

## 🔧 Regras de Adoção

1. **Compatibilidade**: A pessoa deve ter todos os brinquedos que o animal prefere
2. **Sequência**: Os brinquedos da pessoa devem estar na mesma ordem das preferências do animal
3. **Limite**: Cada pessoa pode adotar no máximo 3 animais
4. **Conflito**: Se ambas as pessoas podem adotar o mesmo animal, ele fica no abrigo
5. **Animal Especial (Loco)**: Só pode ser adotado se houver mais de um animal na lista

## 🚀 Como Usar

### Instalação

```bash
npm install
```

### Executar Testes

```bash
npm test
```

### Uso da Classe

```javascript
import { AbrigoAnimais } from "./src/abrigo-animais.js"

const abrigo = new AbrigoAnimais()

// Exemplo de uso
const resultado = abrigo.encontraPessoas(
  "RATO,BOLA", // Brinquedos da pessoa 1
  "BOLA,LASER", // Brinquedos da pessoa 2
  "Rex,Mimi,Fofo" // Animais a serem considerados
)

console.log(resultado.lista)
// Saída possível: ["Fofo - abrigo", "Mimi - pessoa 2", "Rex - pessoa 1"]
```

## 📊 Exemplo de Resultado

```javascript
{
  lista: ["Fofo - abrigo", "Mimi - pessoa 2", "Rex - pessoa 1"]
}
```

## ⚠️ Tratamento de Erros

O sistema retorna erros nos seguintes casos:

- **Brinquedo inválido**: Quando um brinquedo não está na lista de válidos
- **Animal inválido**: Quando um animal não existe no abrigo
- **Brinquedos duplicados**: Quando há brinquedos repetidos na lista
- **Animais duplicados**: Quando há animais repetidos na lista

Exemplo de erro:

```javascript
{
  erro: "Animal inválido"
}
```

## 🧪 Testes

O projeto inclui testes unitários que cobrem:

- Validação de animais inválidos
- Adoção simples com um animal
- Adoção complexa com múltiplos animais e intercalação de brinquedos
- Casos especiais do animal Loco

Para executar os testes:

```bash
npm test
```

## 🛠️ Tecnologias Utilizadas

- **JavaScript (ES6+)**: Linguagem principal
- **Jest**: Framework de testes
- **Node.js**: Runtime JavaScript

## 📝 Licença

Este projeto é parte de um desafio de programação.

## 👤 Autor

Sheila Martins - [sheila31martins]
# desafio-sheila31martins-2025
