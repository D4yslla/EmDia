# EmDia

Projeto desenvolvido para a disciplina de **Webmobile** do curso de **Análise e Desenvolvimento de Sistemas (ADS)**, sob orientação do Prof. Esp. Wellington Menezes.

O **EmDia** é um aplicativo mobile de autocuidado feito em React Native com Expo para acompanhar o consumo de água e os horários dos remédios ao longo do dia. A ideia do app é ser simples, direto e funcionar 100% offline no celular.

> **Observação:** Todos os dados iniciais são fictícios. O aplicativo não recomenda medicamentos, doses ou metas diárias — ele apenas registra o que a própria pessoa informa.

## O que foi implementado

- **Tela Início:** exibe a saudação com a data atual, o cartão de progresso de hidratação do dia (`WaterCard`) e o próximo remédio pendente por ordem de horário, permitindo marcar como tomado ali mesmo.
- **Tela Água:** mostra o total ingerido em relação à meta, três atalhos rápidos (`+200 ml`, `+300 ml` e `+500 ml`) e o histórico do dia listado do mais recente para o mais antigo (com opção de deslizar o item para o lado caso precise apagar um registro feito por engano).
- **Tela Remédios e Cadastro:** lista os medicamentos ordenados pelo horário, destaca visualmente os que já foram tomados (pressionando e segurando o cartão é possível alternar o status caso tenha marcado errado) e abre um modal para cadastrar novos remédios com validação de horário (`HH:mm`).
- **Persistência e virada do dia:** o estado compartilhado fica centralizado via Context API (`EmDiaContext`) e salvo localmente no aparelho com `AsyncStorage`. Quando a data do sistema muda, o app zera os registros de água do dia anterior e volta os remédios cadastrados para o status pendente.

## Tecnologias e versões

- **Expo SDK:** `58` (`expo ~58.1.2`)
- **React Native:** `0.88.2` (React `19.3.0`)
- **Linguagem:** TypeScript (`~6.0.3`)
- **Navegação:** `expo-router` (abas inferiores customizadas e modal de cadastro)
- **Ícones:** `lucide-react-native` + `react-native-svg`
- **Área segura:** `react-native-safe-area-context`
- **Armazenamento local:** `@react-native-async-storage/async-storage`

## Estrutura de pastas

```text
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Barra inferior com as 3 abas (Início, Água e Remédios)
│   │   ├── index.tsx        # Tela Início
│   │   ├── water.tsx        # Tela Água
│   │   └── medicines.tsx    # Tela Remédios
│   ├── _layout.tsx          # Providers (SafeArea, Context) e Stack principal
│   └── add-medicine.tsx     # Modal de cadastro de remédio
├── components/
│   ├── MedicineItem.tsx     # Cartão de remédio (Pendente / Tomado)
│   ├── PrimaryButton.tsx    # Botão reutilizável com ícone e variação de cor
│   ├── WaterCard.tsx        # Cartão de resumo e barra de progresso da água
│   └── WaterLogItem.tsx     # Linha do histórico de consumo de água
├── context/
│   └── EmDiaContext.tsx     # Estado global, persistência e reinício diário
└── theme/
    └── theme.ts             # Cores, espaçamentos, bordas e tipografia
```

## Como executar o projeto

### Pré-requisitos
- **Node.js** instalado na máquina.
- Aplicativo **Expo Go** instalado no celular (Android ou iOS) compatível com o **Expo SDK 58**, ou um emulador Android / simulador iOS configurado.

### Passo a passo

1. Clone este repositório e acesse a pasta do projeto:
```bash
git clone <URL_DO_REPOSITORIO>
cd emdia
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento do Expo:
```bash
npx expo start
```

4. Com o terminal rodando:
   - **No celular físico:** abra o **Expo Go** (na mesma rede Wi-Fi do computador) e escaneie o QR Code exibido no terminal. Caso a rede bloqueie a conexão local, rode `npx expo start --tunnel`.
   - **No emulador:** pressione `a` no terminal para abrir no Android ou `i` para abrir no simulador iOS.

## Integrantes da equipe

- **Dayslla Oliveira** *(Líder do grupo)*
- **Marcos Nogueira**
- **Matheus Pinho**
- **Samuel Lopes**
- **Wesley Sousa**
