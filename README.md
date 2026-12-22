# CAPTAIN AMERICA 3D 🇺🇸

Projeto de ação 3D para Android e navegador, desenvolvido com Three.js.

## Estado atual

Primeira base jogável: cenário de treinamento 3D, personagem placeholder montado com geometria, câmera em terceira pessoa, movimentação por teclado/toque, pulo e arremesso/retorno visual do escudo.

> O personagem atual é um placeholder técnico. Modelo 3D final, animações, combate com inimigos, missões, áudio e empacotamento APK ainda serão integrados em etapas futuras.

## Executar

Abra `index.html` por um servidor HTTP local (módulos ES não funcionam de forma confiável via `file://`). Por exemplo, use a extensão Live Server ou `npx serve .` em um computador. No Android, use um servidor local compatível ou publique a pasta como site estático.

## Controles

- WASD / setas ou direcional na tela: mover
- Espaço (planejado) / botão PULAR: pular
- Botão ARREMESSAR ESCUDO: lançar e recolher o escudo

## Próximas etapas

1. Substituir o placeholder por modelo GLB rigado e animações.
2. Implementar colisões, inimigos, dano e combate corpo a corpo.
3. Fazer o escudo atingir alvos e retornar com trajetória física.
4. Expandir a área para uma cidade com missões e NPCs.
5. Criar build Android instalável e pipeline de testes.
