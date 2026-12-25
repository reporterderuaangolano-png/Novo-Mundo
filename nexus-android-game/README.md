# PROJECTO NEXUS — Android 3D Prototype

Primeiro protótipo jogável de mundo aberto inspirado em Luanda, preparado para empacotamento Android com Capacitor.

## O que já está implementado
- Mundo 3D com grelha de ruas, passeios, casas, zona de mercado, obra com grua e zona costeira.
- Protagonista 3D carregado de GLB (modelo sem rig/animação; deslocação por movimento do grupo).
- NPCs 3D que vagueiam em rotas locais.
- Candongueiros e carros simples, com travagem por proximidade de peões e jogador.
- Câmara de seguimento suavizada.
- Controlos tácteis (joystick, olhar por arrasto, correr e interagir) e teclado.
- HUD com vida, dinheiro, relógio e painel de interacção.
- Botão experimental WebXR: requer navegador e equipamento compatíveis; não garante VR dentro do WebView Android.

## Requisitos
- Node.js 20+
- Ligação à internet na primeira instalação (Three.js, Vite e Capacitor são instalados pelo npm)
- Para gerar APK: Android Studio/Android SDK, JDK 17 ou 21 e Capacitor Android.

## Executar no computador
```bash
npm install
npm run start
```
Abra o endereço indicado pelo Vite num navegador WebGL moderno.

## Preparar Android APK
```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
No Android Studio, aguarde a sincronização do Gradle e use **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
O APK de depuração será normalmente criado em `android/app/build/outputs/apk/debug/app-debug.apk`.

## Observações importantes
- Este pacote é um protótipo funcional inicial, não um jogo comercial completo.
- Os modelos GLB recebidos foram incluídos como recursos. Alguns não possuem rig nem animações; por isso, os NPCs ainda não têm ciclos de caminhada articulados.
- Os edifícios procedurais são exteriores. Interiores funcionais, missões completas, economia, salvamento, tráfego de cruzamentos, áudio e multiplayer ainda precisam de módulos próprios.
- A lógica de trânsito é inicial e precisa de testes em dispositivo real; não deve ser considerada uma simulação rodoviária certificada.
- WebXR depende de suporte do navegador/dispositivo e de contexto seguro HTTPS. Para Meta Quest, validar num navegador compatível ou criar uma build nativa OpenXR dedicada.
- Não foi incluído APK pré-compilado porque o ambiente de construção não dispõe de Android SDK/Gradle configurado. Este é o projecto-fonte Android-ready.

## Recursos 3D incluídos
- `protagonist-dreadlocks.glb`
- `realistic-young-man.glb`
- `realistic-young-black-woman.glb`
- `elderly-black-woman.glb`
- `city-block-corner-building.glb`
- `city-block-diorama.glb`

Os modelos extraídos dos pacotes Mint fornecidos indicam licença CC0 nos respectivos ficheiros README originais. Os ficheiros GLB individuais fornecidos pelo utilizador devem manter a licença/origem indicada pelo fornecedor original.
