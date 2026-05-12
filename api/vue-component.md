# VSpinePlayer

`VSpinePlayer` 是一个为 Vue 3 设计的 Spine 动画组件，它封装了 `SpinePlayer`，通过响应式 Props 和事件，在Vue项目中使用更加简单。

::: tip
如果需要更多功能，可通过`Expose`的`getPlayer`方法获取`player实例`，然后通过player实例自由操作动画播放，API与`基础使用方式`完全一致
:::

## 导入方式变化

::: warning
`4.2.7`or`4.1.7` 版本(包含)及后续版本，导入方式发生了变化！！！
:::

```ts
/**
 * `4.2.7`or`4.1.7`版本之前
 */
import { VSpinePlayer } from 'spine-web-player';

/**
 * `4.2.7`or`4.1.7`版本及后续版本
 */
// 1、直接使用组件
import { VSpinePlayer } from 'spine-web-player/vue3'

// 2、全局注册
import { VSpinePlayerPlugin } from 'spine-web-player/vue3'

app.use(VSpinePlayerPlugin);
// 或自定义名称
app.use(VSpinePlayerPlugin, { name: 'SpinePlayer' });
```


## 特性 {#intro}

- **Vue 3 支持**: 基于 Composition API，易于集成。
- **响应式控制**: 通过 Props 直接控制动画状态（如动画名称、循环等）。
- **事件监听**: 监听 Spine 动画的完整生命周期（加载、播放、结束等）。
- **自动清理**: 组件卸载时自动销毁播放器，防止内存泄漏。

## 使用示例 {#example}

```vue
<template>
  <VSpinePlayer
    :assets="assets"
    :loop="true"
    :animation-name="animationName"
    @loaded="onSpineLoaded"
  />
</template>

<script setup>
import { VSpinePlayer } from 'spine-web-player/vue3';
import { ref } from 'vue';

const assets = { 
  skel: 'path/to/skeleton.json', 
  atlas: 'path/to/skeleton.atlas' 
};
const animationName = ref('idle');

// spine动画加载完毕回调函数
function onSpineLoaded(player) {
  console.log('Spine animation loaded!', player);
}
</script>
```

## Props {#props}

### `assets` {#assets}
- **类型：`ISpineConfig['assets']`**
- **描述：要加载的资源**
```ts
ISpineConfig['assets']: {
  useKTX2?: boolean; // 是否使用ktx2纹理，默认false
  basePath?: string; // 资源基础路径，默认空字符串
  skel: string;
  atlas: string;
  fileAlias?: Record<string, string>; // 文件别名，用于加载资源时替换文件路径，如：{ 'texture.png': 'http://xxx/texture.png' }，注意：此处要么不写，要么一定要写全atlas里用到的所有图片，且正确，否则会加载报错
  textures?: Array<string | Record<string, string>>; // 需要额外加载的自定义纹理图片，可用于插槽图片替换，注意：纹理图的URL不会自动拼接basePath
}
```

### `type` {#type}
- **类型：`'auto' \| 'webgl' \| 'canvas2d'`**
- **描述：渲染器类型，默认`auto`**

### `animationName` {#animationName}
- **类型：`string`**
- **描述：要播放的动画名称**

### `loop` {#loop}
- **类型：`boolean`**
- **描述：是否循环播放，默认`false`**

### `autoPlay` {#autoPlay}
- **类型：`boolean`**
- **描述：是否加载完自动播放，默认`true`**

### `filters` {#filters}
- **类型：`ISpineFilters`**
- **描述：应用滤镜效果，默认无滤镜**
```ts
enum ShaderType {
  NONE = 'none', // 无滤镜
  BLUR = 'blur', // 模糊
  GRAYSCALE = 'grayscale', // 灰白
  CUSTOM = 'custom', // 自定义
}

interface ISpineFilters {
  type?: ShaderType; // 滤镜类型，默认none
  params?: {
    blurSize?: number;
    grayscaleLight?: number;
    customFragmentShader?: string; // 自定义着色器片段代码
  };
}
```

### `background` {#background}
- **类型：`IBackground | string;`**
- **描述：设置画布背景**
```ts
interface IBackground {
  color?: string; // 背景颜色，默认透明
  cacheKey?: string; // 背景图片缓存key，默认空字符串，支持url或base64
  imageUrl?: string; // 背景图片，默认空字符串，支持url或base64
  fit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down'; // 背景图片适应方式，默认cover
}
```

### `customScale` {#customScale}
- **类型：`number`**
- **描述：缩放比例，范围`0.1~1.5`，默认`1.0`**

### `dynamicCalcBound` {#dynamicCalcBound}
- **类型：`boolean`**
- **描述：是否每个动画动态计算最大边界，默认`false`**

### `debugMode` {#debugMode}
- **类型：`boolean`**
- **描述：是否调试模式渲染，默认`false`**

### `premultipliedAlpha` {#premultipliedAlpha}
- **类型：`boolean`**
- **描述：是否开启预乘透明度，默认`false`**

### `triangleRendering` {#triangleRendering}
- **类型：`boolean`**
- **描述：是否开启三角形渲染--`canvas2d`渲染时配置生效，默认`false`**

### `renderFirstScreen` {#renderFirstScreen}
- **类型：`boolean`**
- **描述：是否渲染首屏，`autoPlay`为`false`时生效，默认`false`**

### `cleanAssetsCache` {#cleanAssetsCache}
- **类型：`boolean`**
- **描述：是否清除上一个资源缓存，默认`false`**

### `uniBlendMode` {#uniBlendMode}
- **类型：`boolean`**
- **描述：是否开启统一的标准混合模式，开启后有助于减少drawcall，但会相应的牺牲部分效果（因素材而异并不绝对，如：阴影），默认`false`**

### `positionOffset` {#positionOffset}
- **类型：`{ x?: string \| number; y?: string \| number }`**
- **描述：动画在画布上的位置偏移，与 [ISpineConfig](./common-config.md) 中 `positionOffset` 一致。**



## Events {#events}

| 事件名 | 参数 | 描述 |
| --- | --- | --- |
| `beforeload` | - | 资源加载前触发。 |
| `loaded` | `player: SpineInstance` | 资源加载完成时触发。 |
| `complete` | `trackEntry: TrackEntry` | 动画播放完成时触发（非循环）。 |
| `end` | `trackEntry: TrackEntry` | 动画结束时触发（循环动画每次结束）。 |
| `event` | `event: SpineEvent, trackEntry: TrackEntry` | 触发 Spine 内部事件时触发。 |
| `update` | `time: TimeKeeper, drawCall?: number` | 每帧渲染更新时触发。 |
| `firstdraw` | `player: SpineInstance` | 首次绘制完成时触发。 |

## Expose {#expose}

通过 `ref` 获取组件实例后，可以调用以下方法：

```vue
<template>
  <VSpinePlayer ref="vPlayerRef" ... />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { VSpinePlayer } from 'spine-web-player/vue3';
import type { SpinePlayer } from 'spine-web-player';

const vPlayerRef = ref<VSpinePlayer | null>(null);

let player: SpinePlayer | null = null;
onMounted(() => {
  // 获取player实例
  player = vPlayerRef.value?.getPlayer();
})
</script>
```

- **`getPlayer(): SpinePlayer | null`**
  > 获取底层的 `SpinePlayer` 实例。

- **`loadSpine()`**
  > 手动触发 Spine 资源的加载。
