# 🚁 Drone Vision Watch — Motiva

**Disciplina:** Cross-Platform Application Development  
**Curso:** Ciência da Computação — FIAP  

---

## 👥 Integrantes

| Nome | RM |
|------|----|
| Auro Vanetti | RM563761 |
| Enzo H. K. Nishida | RM565052 |
| Renan Mano Otero | RM554911 |
| Marco Antonio Ferreira Fonseca | RM566434 |
| Bruno Soares de Santanna | RM562235 |
| Enzo Yokokura Araujo | RM564177 |

> ⚠️ Substitua os dados acima com seus nomes e RMs antes de entregar.

---

## 📱 O que o app faz

O **Drone Vision Watch** é um aplicativo mobile para operadores de campo da **Motiva**, empresa responsável pela manutenção de faixas de domínio em rodovias. O app simula o monitoramento de vegetação detectado por **drones com IA (modelo XGBoost + visão computacional)**.

### Funcionalidades

| Funcionalidade | Tela |
|----------------|------|
| Lista de ocorrências detectadas pelo drone | `ListaScreen` |
| Cadastro manual de nova ocorrência | `CadastroScreen` |
| Detalhe completo de cada ocorrência | `DetalheScreen` |
| Cálculo automático do risco pela altura da grama | `formatadores.ts` |
| Persistência das ocorrências entre sessões | `OcorrenciasContext` + AsyncStorage |
| Captura/seleção real de foto (.jpg/.png) via câmera ou galeria | `CadastroScreen` |
| Registrar corte realizado (remove a ocorrência do estado e do AsyncStorage) | `DetalheScreen` |

## 🗂️ Estrutura do Projeto

```
drone-vision-watch-expo/
├── App.tsx                        # Raiz — navegação condicional com useState
├── app.json                       # Configuração Expo
├── package.json
├── tsconfig.json
│
└── src/
    ├── screens/                   # Telas 
    │   ├── ListaScreen.tsx        # Tela 1: lista de ocorrências
    │   ├── CadastroScreen.tsx     # Tela 2: cadastro de ocorrência
    │   └── DetalheScreen.tsx      # Tela 3: detalhe da ocorrência
    │
    ├── components/                # Componentes reutilizáveis
    │   ├── OcorrenciaCard.tsx     # Card obrigatório da Sprint 2
    │   └── index.ts               # Barrel export
    │
    ├── types/                     # Modelagem TypeScript
    │   └── ocorrencia.ts          # type Ocorrencia 
    │
    ├── data/                      # Mock de dados
    │   └── ocorrencias.ts         # Array fixo com 4 ocorrências iniciais
    │
    ├── context/                   # Estado global
    │   └── OcorrenciasContext.tsx # useState + AsyncStorage 
    │
    └── utils/                     # Utilitários puros
        ├── tema.ts                # Design tokens 
        └── formatadores.ts        # Funções: calcularRisco, dataHoje, etc.
```

## 📹 Vídeo de Demonstração

> Link: [(https://youtu.be/oj_QUzsOlQs)]

O vídeo demonstra:
1. App rodando no Expo
2. Lista de ocorrências mockadas
3. Navegação para o detalhe (toque no card)
4. Cadastro de nova ocorrência com validação
5. Nova ocorrência aparecendo na lista
6. Registrar corte (remove da lista)
