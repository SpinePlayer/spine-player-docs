# 开始

## 安装 {#intasll}

你可以通过 npm, yarn, 或 pnpm 等包管理器来安装 `spine-web-player`。

```bash
npm install spine-web-player
# or
yarn add spine-web-player
# or
pnpm add spine-web-player
```

## 版本说明 {#version}

版本规则与官方Spine版本保持小版本号一致，目前支持的有`4.2`、`4.1`版本。

::: warning
- 由于只更新patch版本，因此为避免版本更新带来的api差异，需要开发者锁定当前使用的完整版本号
- spine资源的小版本号要与播放器一致，如`4.2.x`的资源，最好使用`4.2.x`的播放器
:::

```shell
# 指定安装4.1.x
npm i spine-web-player@~4.1
```

## 基本用法 {#basic}

安装完成后，你可以在你的代码中引入 `SpinePlayer` 并开始使用它。下面是一个基础的示例，展示了如何加载并播放一个 Spine 动画。

1.  **准备一个 HTML 容器**

    首先，在你的 HTML 文件中创建一个用于承载 Spine 动画的容器。

    ```html
    <div id="spine-container" style="width: 600px; height: 400px;"></div>
    ```

2.  **编写 JavaScript 代码**

    接下来，创建一个脚本来初始化播放器并加载你的 Spine 资源。

    ```javascript
    import SpinePlayer from 'spine-web-player';

    // 获取容器元素
    const container = document.getElementById('spine-container');

    // 创建 SpinePlayer 实例（可选传入渲染类型、背景、帧回调等）
    const player = new SpinePlayer(container, {
      type: 'auto', // 'auto' | 'webgl' | 'canvas2d'
    });

    // 加载动画资源并播放
    await player.loadSpine({
      assets: {
        skel: 'path/to/your/skeleton.json', // 骨骼文件，亦支持 .skel
        atlas: 'path/to/your/skeleton.atlas', // 图集文件
        useKTX2: false,
      },
      animationName: 'idle', // 要播放的动画名称
      loop: true, // 是否循环
      autoPlay: true, // 加载完成后是否自动播放，默认 true
    });
    ```

    ::: tip
    请确保将 `path/to/your/skeleton.json` 和 `path/to/your/skeleton.atlas` 替换为你自己的资源路径。
    :::

## 下一步

现在你已经成功创建了第一个 Spine 动画！你可以继续探索以下内容：

-   了解更多关于 [SpinePlayer 的基本用法](../api/basic-usage.md)。
-   如果你在 Vue 项目中使用，可以查看 [Vue 组件的用法](../api/vue-component.md)。
-   对于更复杂的场景，例如管理多个动画，请参考 [高级用法](../api/advanced-usage.md)。
