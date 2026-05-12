# SpinePlayer

`SpinePlayer` 适用于一个画布渲染一个Spine的普通播放。

::: tip
如果当前的API满足不了您的使用需求，可以通过player实例获取`skeletion`、`animationState`、`assetManager`等对象自由操作
:::


## 特性 {#intro}

- **自动渲染降级**：默认`auto`模式，支持 WebGL 时优先使用 `SpineWebGL` 以获得高性能渲染，否则自动降级到 `SpineCanvas`，同时也支持指定`webgl`或`canvas2d`方式播放。
- **默认适配画布大小**：基于画布Fit（保持原始比例的情况下最大化完整展示）方式展示，同时支持动画大小缩放。


## 使用示例 {#example}

```typescript
import SpinePlayer from 'spine-web-player';

// 1. 创建实例
const player = new SpinePlayer(document.getElementById('spine-container'));

// 2. 加载并播放动画
await player.loadSpine({
  assets: {
    skel: 'path/to/skeleton.json',
    atlas: 'path/to/skeleton.atlas',
  },
  animationName: 'idle',
  loop: true,
});

// 3. 控制播放
player.playAnimation('run', true);

// 4. 销毁实例
player.dispose();
```


## 构造函数 {#constructor}

### `new SpinePlayer(el, options?)`

- **`el: HTMLElement | HTMLCanvasElement`**: 挂载 Spine 动画的 DOM 元素或 Canvas 元素。
- **`options?: ISpineOptions`**: (可选) 播放器选项。


### `ISpineOptions`

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `type?` | `'auto' \| 'webgl' \| 'canvas2d'` | 渲染器类型，默认为 `'auto'`，自动检测 WebGL 支持。 |
| `triangleRendering?` | `boolean` | 是否开启三角形渲染，仅在 `canvas2d` 模式下生效。 |
| `background?`  |  `IBackground \| string` | 背景配置，支持颜色或图片url |
| `onUpdate?` | `(time: TimeKeeper, drawCall?: number) => void;` | 渲染更新时的回调，`webgl` 模式下会额外传递 `drawCall` 数量。 |

```ts
class TimeKeeper {
    maxDelta: number;
    framesPerSecond: number;
    delta: number;
    totalTime: number;
    private lastTime;
    private frameCount;
    private frameTime;
    update(): void;
}
```



## 属性 {#attrs}

### `gl` {#gl}
- **类型：`WebGLRenderingContext | null`**
- **描述：WebGL 渲染上下文，非 WebGL 模式下为 `null`**

### `htmlCanvas` {#htmlCanvas}
- **类型：`HTMLCanvasElement`**
- **描述：播放器使用的 Canvas 元素**

### `dpr` {#dpr}
- **类型：`number`**
- **描述：当前画布设备像素比，默认 `window.devicePixelRatio`（或 `1`）。影响离屏画布分辨率与清晰度，可在性能与画质之间权衡。**

### `spineVersion` {#spineVersion}
- **类型：`string`**
- **描述：Spine 文件的版本**

### `spineBounds` {#spineBounds}
- **类型：`IBound | null`**
- **描述：Spine 动画的边界矩形**

### `spineEvents` {#spineEvents}
- **类型：`Event[]`**
- **描述：Spine 动画中定义的所有事件**

### `animationName` {#animationName}
- **类型：`string`**
- **描述：当前播放的动画名称**

### `assetManager` {#assetManager}
- **类型：`AssetManager`**
- **描述：资源管理器实例**

### `animationState` {#animationState}
- **类型：`AnimationState | null`**
- **描述：动画状态机实例**

### `skeleton` {#skeleton}
- **类型：`Skeleton | null`**
- **描述：骨骼实例**

### `isLoaded` {#isLoaded}
- **类型：`boolean`**
- **描述：资源是否已加载完成**

### `isPaused` {#isPaused}
- **类型：`boolean`**
- **描述：动画是否处于暂停状态**

### `isDisposed` {#isDisposed}
- **类型：`boolean`**
- **描述：实例是否已调用 `dispose` 完成销毁**


## 方法 {#methods}

### `loadSpine(config: ISpineConfig): Promise<void>` <Badge type="danger" text="核心方法" /> {#loadSpine}
> 加载spine动画
- **参数：**
  - `config`: Spine 配置对象。
- **类型：**
```ts
interface ISpineConfig {
  loop?: boolean; // 是否循环播放，默认false
  debugMode?: boolean; // 是否调试模式，默认false
  animationName?: string; // 初始动画名称，不传默认播放第一个动画
  customScale?: number; // 缩放比例，默认1，范围0.1~1.5
  dynamicCalcBound?: boolean; // 是否动态计算边界，默认false
  premultipliedAlpha?: boolean; // 是否开启预乘alpha，默认false，只对webgl模式生效
  autoPlay?: boolean; // 是否自动播放，默认为true，加载完自定播放
  renderFirstScreen?: boolean; // 是否渲染首屏，默认false，autoPlay为false时生效
  cleanAssetsCache?: boolean; // 是否清除上一个资源缓存，默认false
  uniBlendMode?: boolean; // 是否开启统一的标准混合模式，开启后有助于减少drawcall，但会相应的牺牲部分效果（因素材而异并不绝对，如：阴影），默认关闭
  positionOffset?: {
    x?: string | number; // 动画位置偏移 x，默认 0
    y?: string | number; // 动画位置偏移 y，默认 0
  };
  // 资源路径
  assets: {
    useKTX2?: boolean; // 是否使用ktx2纹理，默认false
    basePath?: string; // 资源基础路径，默认空字符串
    skel: string;
    atlas: string;
    fileAlias?: Record<string, string>; // 文件别名，用于加载资源时替换文件路径，如：{ 'texture.png': 'http://xxx/texture.png' }，注意：此处要么不写，要么一定要写全atlas里用到的所有图片，且正确，否则会加载报错
    textures?: Array<string | Record<string, string>>; // 需要额外加载的自定义纹理图片，可用于插槽图片替换，注意：纹理图的URL不会自动拼接basePath
  };
  // 回调函数--如需更多事件监听，请获取实例的animationState，并监听事件
  hooks?: {
    onBeforeLoad?: () => void;
    onLoaded?: (spineInstance?: SpineInstance) => void;
    onComplete?: (trackEntry?: TrackEntry) => void;
    onEnd?: (trackEntry?: TrackEntry) => void;
    onEvent?: (spineEvent?: SpineEvent, trackEntry?: TrackEntry) => void;
    onFirstDraw?: (spineInstance?: SpineInstance) => void;
  };
  filters?: ISpineFilters; // 滤镜配置
}
```
请参考 [ISpineConfig](./common-config.md)

### `setDpr(dpr: number): number` {#setDpr}
> 设置画布设备像素比（写入内部实例的 `dpr` 字段）。
- **参数：**
  - `dpr`: 建议大于 0；常用场景为根据机型或性能策略在 `devicePixelRatio` 基础上缩放。

### `loadTexture(texture: string | Record<string, string>): Promise<void>` {#loadTexture}
> 向资源管理器加载额外纹理（如插槽替换用图），内部会 `await assetManager.loadAll()`。
- **参数：**
  - `texture`: 单个纹理 URL，或 `{ [逻辑名]: url }` 形式的映射。

### `removeTexture(textureKey: string): void` {#removeTexture}
> 从资源管理器中移除指定 key 的纹理。

### `playAnimation(animationName: string, loop?: boolean, trackIndex?: number): void` {#playAnimation}
> 播放指定的动画。
- **参数：**
  - `animationName`: 要播放的动画名称。
  - `loop` (可选): 是否循环播放，默认为 `false`。
  - `trackIndex` (可选): 动画轨道索引，默认为 `0`。

### `setMix(mix: number): void` {#setMix}
> 设置动画之间的过渡混合时间。
- **参数：**
  - `mix`: 混合时间（秒）。

### `setTimeScale(timeScale: number): void` {#setTimeScale}
> 设置动画播放速度。
- **参数：**
  - `timeScale`: 时间缩放比例，`1` 为正常速度。

### `changeSlot(slotName: string, attachmentName: string): void` {#changeSlot}
> 更换插槽中的附件。
- **参数：**
  - `slotName`: 插槽名称
  - `attachmentName`: 附件名称

### `changeSkin(skin: string): void` {#changeSkin}
> 更换皮肤。
- **参数：**
  - `skin`: 皮肤名称

### `hackTextureBySlotName(slotName: string, textureName: string, persistent?: boolean,): void` {#hackTextureBySlotName}
> 通过插槽名称替换纹理。
- **参数：**
  - `slotName`: 插槽名称
  - `textureName`: 纹理名称（确保已加载的纹理图）
  - `persistent`(可选): 是否永久保留替换，默认在切换动画后即恢复原来的纹理

### `getSkins(): string[]` {#getSkins}
> 获取所有皮肤的名称列表。

### `getAnimations(): string[]` {#getAnimations}
> 获取所有动画的名称列表。

### `hasAnimation(animationName: string): boolean` {#hasAnimation}
> 检查是否存在指定的动画。
- **参数：**
  - `animationName`: 要检查的动画名称。

### `getSlotAttachment(slotName: string): Attachment | null` {#getSlotAttachment}
> 获取插槽的附件对象
- **参数：**
  - `slotName`: 要查找的插槽名称。

### `drawStatic(animationName: string, trackIndex?: number): void` {#drawStatic}
> 静态绘制动画的第一帧
- **参数：**
  - `animationName`: 动画名称。
  - `trackIndex` (可选): 动画轨道索引，默认为 `0`。

### `seekToTime(time: number, trackIndex: number = 0): void` {#seekToTime}
> 跳到指定时间播放
- **参数：**
  - `time`: 时间，单位秒
  - `trackIndex`: (可选): 动画轨道索引，默认为 `0`。

### `getAnimationDuration(animationName?: string): number` {#getAnimationDuration}
> 获取动画时长
- **参数：**
  - `animationName`: 动画名称
- **返回值：**
  - 动画时长，单位秒

### `setAnimationName(animationName: string, loop?: boolean, trackIndex?: number): boolean` {#setAnimationName}
> 设置当前轨道动画（不自动处理暂停态下的启动逻辑；一般播放请用 `playAnimation`）。
- **参数：**
  - `animationName`: 动画名称
  - `loop`: 是否循环
  - `trackIndex`: (可选): 动画轨道索引，默认为 `0`。
- **返回值：**
  - 是否设置成功；动画不存在时为 `false`

### `setBackground(background?: IBackground | string, immediatelyRender?: boolean): Promise<void>` {#setBackground}
> 设置画布背景
- **参数：**
  - `background`: 内容
  - `immediatelyRender`: 是否马上渲染，否的话会跟随下一帧动画渲染
- **类型：**
```ts
interface IBackground {
  color?: string; // 背景颜色，默认透明
  cacheKey?: string; // 背景图片缓存key，默认空字符串，支持url或base64
  imageUrl?: string; // 背景图片，默认空字符串，支持url或base64
  fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'; // 背景图片适应方式，默认cover
}
```

### `addSlotFollowListener(slotName: string, callback: (arg1?: IBonePosition) => void): void` {#addSlotFollowListener}
> 增加挂点监听回调
- **参数：**
  - `slotName`: 插槽名称。
  - `callback`: 回调函数，每帧会被调用一次，参数为挂点坐标
- **类型：**
```ts
type IBonePosition = {
  x?: number; // 骨骼x坐标，基于dom坐标系
  y?: number; // 骨骼y坐标，基于dom坐标系
  scaleX?: number; // 骨骼缩放x
  scaleY?: number; // 骨骼缩放y
  rotation?: number; // 骨骼旋转
  boundX?: number; // 边界x坐标，基于左下角坐标系
  boundY?: number; // 边界y坐标，基于左下角坐标系
  opacity?: number; // 插槽透明度
}
```

### `removeSlotFollowListener(slotName: string): void` {#removeSlotFollowListener}
> 移除挂点监听回调
- **参数：**
  - `slotName`: 插槽名称。

### `updateConfig(config: IUpdateConfig): void` {#updateConfig}
> 动态更新配置项，如 `customScale`、`premultipliedAlpha`、`positionOffset`。
- **参数：**
  - `config`: 要更新的配置项。
- **类型：**
```ts
type IUpdateConfig = Pick<ISpineConfig, 'customScale' | 'premultipliedAlpha' | 'positionOffset'>
```

### `clear(): void` {#clear}
> 清除画布。

### `start(): void` {#start}
> 开始播放。

### `resume(): void` {#resume}
> 恢复播放。

### `stop(): void` {#stop}
> 停止播放。

### `dispose(): void` {#dispose}
> 销毁播放器实例，释放所有资源。
