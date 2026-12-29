# 浮动标签输入 · Floating Label Input

[English](README.md) · **简体中文**

聚焦时标签逐字抬升，描边从标签中间向两边让出缺口。

[在线调整此动效](https://tuneshape.orocoa.com/#/effect/bencho-label-input) · [动效说明与默认参数](https://tuneshape.orocoa.com/effects/bencho-label-input/) · [全部开源动效](../../README.zh-CN.md)

## 本地运行

从仓库根目录执行。各示例使用公开的共享渲染源码，完整网页编辑器不是运行依赖。

```sh
cd effects
pnpm install --frozen-lockfile
pnpm dev --open /examples/bencho-label-input/
```

使用 `config.json` 调整配置；点击 Play / Pause / Replay 验证播放与打断。构建全部示例：`pnpm build`。

## 起点与终点

空输入框，类型 Email，标签「Email」，圆角 20px。输入内容不保存。背景 #f1f1f1。前景 #242424。

## 触发方式

标签抬高 26px、缩放 .78，字形按 24ms 间隔轻跳；失焦后有内容则保持标签，密码显隐切换不丢失输入。

## 时序

响应基准 600 ms，源基准 600ms。观察倍速统一作用于动效与自动间隔，不写入 JSON；配置保留实际曲线与物理响应。

## 进入与退出

目录悬停、聚焦或手机 Preview 演示。移开且失焦、离屏和后台停止；再次进入可重播，编辑内容不改变目录默认配置。

## 重复操作与打断

手动操作取消等待重播；暂停冻结当前时钟，继续后接续。禁用时释放旧拖动，销毁清理帧、计时器与监听。

## 减少动态效果

减少动态时不自动演示或漂浮，选择、拖动、键盘和真实输入仍可用，结果直接呈现。

## 源码、配置与许可

- [config.json](config.json)
- [共享渲染源码](../../src/HistoryPreview.tsx)
- [基础渲染源码](../../src/Preview.tsx)
- [MIT](../../LICENSE) · [第三方与字体许可](../../THIRD_PARTY_NOTICES.txt)

[此动效来源与署名](SOURCE_NOTICE.txt)
