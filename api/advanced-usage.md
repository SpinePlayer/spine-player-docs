# SpineManage

`SpineManage` 主要适用于需要同时展示多个 Spine 动画的复杂场景。

::: tip
默认使用`webgl`方式渲染，不支持切换`canvas2d`方式
:::

## 特性 {#intro}

- **多动画管理**：在同一个 WebGL 上下文中加载和管理多个独立的 Spine 骨骼动画。
- **自定义坐标**：可以自由设置边界大小和坐标位置，坐标原点和锚点都在左下角。
- **批量渲染**：将使用相同纹理图集的绘制操作进行批处理，显著减少 draw call。
- **动态加载/卸载**：支持在运行时动态添加和移除 Spine 实例。

## 使用示例  {#example}

```typescript
import { SpineManage } from 'spine-web-player';

// 1. 创建管理器实例
const manager = new SpineManage(document.getElementById('canvas-container'));

// 2. 加载第一个 Spine 实例
manager.loadSpine({
  uuid: 'spine-1',
  assets: { skel: 'path/to/hero.json', atlas: 'path/to/hero.atlas' },
  animationName: 'run',
});

// 3. 加载第二个 Spine 实例
manager.loadSpine({
  uuid: 'spine-2',
  assets: { skel: 'path/to/monster.json', atlas: 'path/to/monster.atlas' },
  animationName: 'attack',
});

// 4. 控制单个实例
manager.pause('spine-1');
manager.resume('spine-2');

// 5. 销毁管理器
manager.disposeAll();
```

## 构造函数 {#constructor}

### `new SpineManage(el, options?)`

- **`el: HTMLElement | HTMLCanvasElement`**: 挂载用的 DOM 元素或 Canvas。
- **`options?: ISpineMangeOptions`**: (可选) 管理器选项。

### `ISpineMangeOptions`

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `background?` | `IBackground \| string;` | 背景配置，支持颜色或图片url |
| `onUpdate?` | `(time: TimeKeeper, drawCall?: number) => void` | 每帧渲染回调；与 `SpinePlayer` 一致，会传入 `TimeKeeper` 与（WebGL 下）`drawCall`。 |


## 属性 {#attrs}

### `gl` {#gl}
- **类型：`WebGLRenderingContext`**
- **描述：WebGL 渲染上下文**

### `htmlCanvas` {#htmlCanvas}
- **类型：`HTMLCanvasElement`**
- **描述：播放器使用的 Canvas 元素**

### `dpr` {#dpr}
- **类型：`number`**
- **描述：当前画布设备像素比。可直接赋值 `manager.dpr = x` 以调整离屏分辨率（无单独 `setDpr` 方法）。**

### `assetManager` {#assetManager}
- **类型：`AssetManager`**
- **描述：资源管理器实例**

### `isDisposed` {#isDisposed}
- **类型：`boolean`**
- **描述：管理器是否已调用 `disposeAll` 完成销毁**


## 方法 {#methods}

### `loadSpine(config: ISpineMangeConfig): Promise<void>` <Badge type="danger" text="核心方法" /> {#loadSpine}
> 加载spine动画
- **参数：**
  - `config`: Spine 配置对象
- **类型：**
```ts
interface ISpineMangeConfig extends Omit<ISpineConfig, 'customScale'> {
  uuid: string; // spine动画的唯一ID
  bound?: IBound; // 自定义边界设置
  zIndex?: number; // 层级，默认 0
}
```
请参考 [ISpineConfig](./common-config.md)

### `loadTexture(texture: string | Record<string, string>): Promise<void>` {#loadTexture}
> 加载额外纹理到共享 `AssetManager`，供多实例插槽替换等使用。

### `removeTexture(textureKey: string): void` {#removeTexture}
> 从资源管理器中移除指定纹理。

### `playAnimation(uuid: string, options?: IOptions): void` {#playAnimation}
> 播放指定实例的动画。
- **参数：**
  - `uuid`: spine唯一ID
  - `options` (可选): 播放选项。
- **类型：**
```ts
interface IOptions {
  animationName?: string, // 动画名称
  loop?: boolean, // 是否循环
  bound?: IBound, // 动画坐标
  trackIndex?: number, // 动画轨道索引
}
```

### `getAnimationName(uuid: string): string | void` {#getAnimationName}
> 获取当前的动画名称
- **参数：**
  - `uuid`: spine唯一ID

### `getAnimationState(uuid: string): AnimationState | null` {#getAnimationState}
> 获取指定spine的 `AnimationState` 对象。
- **参数：**
  - `uuid`: spine唯一ID

### `getSkeleton(uuid: string): Skeleton | null` {#getSkeleton}
> 获取指定实例的 `Skeleton` 对象。
- **参数：**
  - `uuid`: spine唯一ID

### `getVersion(uuid: string): string | void` {#getVersion}
> 获取指定spine的版本号
- **参数：**
  - `uuid`: spine唯一ID

### `getBounds(uuid: string): IBound | void` {#getBounds}
> 获取指定spine的边界信息
- **参数：**
  - `uuid`: spine唯一ID

### `getEvents(uuid: string): Event[]` {#getEvents}
> 获取指定spine的事件信息
- **参数：**
  - `uuid`: spine唯一ID

### `getSkins(uuid: string): string[]` {#getSkins}
> 获取指定spine的皮肤名称列表
- **参数：**
  - `uuid`: spine唯一ID

### `getAnimations(uuid: string): string[]` {#getAnimations}
> 获取指定spine的动画名称列表
- **参数：**
  - `uuid`: spine唯一ID

### `hasAnimation(uuid: string, animationName: string): boolean` {#hasAnimation}
> 检查指定spine是否拥有某动画名称
- **参数：**
  - `uuid`: spine唯一ID
  - `animationName`: 动画名称

### `setTimeScale(uuid: string, timeScale: number): void` {#setTimeScale}
> 设置指定spine的时间缩放（速度）
- **参数：**
  - `uuid`: spine唯一ID
  - `timeScale`: 时间缩放系数

### `setMix(uuid: string, mix: number): void` {#setMix}
> 设置指定实例动画状态机的默认过渡混合时间。
- **参数：**
  - `uuid`: spine唯一ID
  - `mix`: 混合时间（秒）

### `getSlotAttachment(uuid: string, slotName: string): Attachment | null` {#getSlotAttachment}
> 获取插槽的附件对象
- **参数：**
  - `uuid`: spine唯一ID
  - `slotName`: 要查找的插槽名称。

### `seekToTime(uuid: string, time: number, trackIndex: number = 0): void` {#seekToTime}
> 跳到指定时间播放
- **参数：**
  - `uuid`: spine唯一ID
  - `time`: 时间，单位秒
  - `trackIndex`: (可选): 动画轨道索引，默认为 `0`。

### `getAnimationDuration(uuid: string, animationName?: string): number` {#getAnimationDuration}
> 获取动画时长
- **参数：**
  - `uuid`: spine唯一ID
  - `animationName`: 动画名称
- **返回值：**
  - 动画时长，单位秒

### `updateBound(uuid: string, bound: IBound): void` {#updateBound}
> 动态更新坐标边界及锚点
- **参数：**
  - `uuid`: spine唯一ID
  - `bound`: 坐标边界及锚点参数
- **类型：**
```ts
interface IBound {
  x: number;
  y: number;
  width: number;
  height: number;
  anchorX?: number; // 锚点坐标
  anchorY?: number;
}
```

### `setZIndex(uuid: string, zIndex: number): void` {#setZIndex}
> 设置动画层级
- **参数：**
  - `uuid`: spine唯一ID
  - `zIndex`: 动画层级

### `getPlayStatus(uuid: string): IRenderItem | null` {#getPlayStatus}
> 获取指定动画的播放状态
- **参数：**
  - `uuid`: spine唯一ID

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

### `addSlotFollowListener(uuid: string, slotName: string, callback: (arg1?: IBonePosition) => void): void` {#addSlotFollowListener}
> 增加挂点监听回调
- **参数：**
  - `uuid`: spine唯一ID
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

### `removeSlotFollowListener(uuid: string, slotName: string): void` {#removeSlotFollowListener}
> 移除挂点监听回调
- **参数：**
  - `uuid`: spine唯一ID
  - `slotName`: 插槽名称。

### `hide(uuid: string): void` {#hide}
> 隐藏指定动画
- **参数：**
  - `uuid`: spine唯一ID

### `resume(uuid: string): void` {#resume}
> 显示（恢复）指定动画。
- **参数：**
  - `uuid`: spine唯一ID

### `pause(uuid: string): void` {#pause}
> 暂停指定动画。
- **参数：**
  - `uuid`: spine唯一ID

### `start(): void` {#start}
> 启动整个渲染。

### `stop(): void` {#stop}
> 停止整个渲染。

### `changeSlot(uuid: string, slotName: string, attachmentName: string): void` {#changeSlot}
> 更换指定实例插槽的附件。
- **参数：**
  - `uuid`: spine唯一ID
  - `slotName`: 插槽名称
  - `attachmentName`: 附件名称

### `hackTextureBySlotName(uuid: string, slotName: string, textureName: string, persistent?: boolean): void` {#hackTextureBySlotName}
> 通过插槽名称替换纹理。
- **参数：**
  - `uuid`: spine唯一ID
  - `slotName`: 插槽名称
  - `textureName`: 纹理名称（确保已加载的纹理图）
  - `persistent`(可选): 是否永久保留替换，默认在切换动画后即恢复原来的纹理

### `changeSkin(uuid: string, skin: string): void` {#changeSkin}
> 更换指定实例的皮肤。
- **参数：**
  - `uuid`: spine唯一ID。
  - `skin`: 要更换的皮肤名称

### `disposeByUUID(uuid: string): void` {#disposeByUUID}
> 销毁指定的 Spine 实例并释放其资源。
- **参数：**
  - `uuid`: spine唯一ID。

### `disposeAll(): void` {#disposeAll}
> 销毁所有实例和管理器本身，释放所有 WebGL 资源。
