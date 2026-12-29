# Floating Ring Carousel · 漂浮转盘轮播

**English** · [简体中文](README.zh-CN.md)

Cards float on a continuous ring, with independent drag, settle and inward tilt.

[Open this effect in the editor](https://tuneshape.orocoa.com/#/effect/bencho-carousel) · [Effect guide and default parameters](https://tuneshape.orocoa.com/en/effects/bencho-carousel/) · [All open-source effects](../../README.md)

## Run locally

Run from the repository root. Each example uses the public shared renderer; the website editor is not a runtime dependency.

```sh
cd effects
pnpm install --frozen-lockfile
pnpm dev --open /examples/bencho-carousel/
```

Edit `config.json` to adjust the configuration. Use Play / Pause / Replay to check playback and interruption. Build all examples with `pnpm build`.

## States and motion

5 cards, radius 138px, depth 100 and 20px corners. Float 15, sink 50, settle 50, keyboard focus color #242424. Background #f1f1f1.

## Interaction

Preserves the original public component geometry and gesture thresholds. Use pointer, touch and keyboard; slider controls retain native slider semantics.

## Motion notes 3

Response baseline 600 ms (source 600ms). Observation speed applies to motion and auto intervals, and is never serialized.

## Motion notes 4

Hover, focus or mobile Preview demonstrates the catalog. Leaving and blurring, offscreen and background stop it. Reentry replays; editor content never changes catalog defaults.

## Repeated input and interruption

Manual input cancels pending demonstrations. Pause freezes current clocks and resume continues them. Disable releases old gestures; destroy removes frames, timers and listeners.

## Reduced motion

Reduced motion disables automatic demonstrations and floating. Manual choice, dragging, keyboard and real input remain available with immediate results.

## Source, configuration, and license

- [config.json](config.json)
- [Shared renderer source](../../src/HistoryPreview.tsx)
- [Basic renderer source](../../src/Preview.tsx)
- [MIT](../../LICENSE) · [Third-party and font notices](../../THIRD_PARTY_NOTICES.txt)

[Effect-specific source and attribution](SOURCE_NOTICE.txt)
