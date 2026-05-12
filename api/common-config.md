# 公共配置 (ISpineConfig)

`ISpineConfig` 是 `SpinePlayer` 和 `SpineManage` 加载 Spine 动画时通用的配置对象。它包含了控制动画行为、资源加载和事件回调的各种选项。

## 主要配置项 {#main}

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `loop` | `boolean` | `false` | 是否循环播放。 |
| `debugMode` | `boolean` | `false` | 是否开启调试模式。 |
| `animationName` | `string` | - | 初始动画名称，不传则默认播放第一个。 |
| `customScale` | `number` | `1.0` | 动画缩放比例，默认1，范围0.1~1.5。 |
| `dynamicCalcBound` | `boolean` | `false` | 是否动态计算边界。 |
| `premultipliedAlpha` | `boolean` | `false` | 是否开启预乘 alpha（仅 `webgl` 模式）。 |
| `autoPlay` | `boolean` | `true` | 是否加载后自动播放。 |
| `renderFirstScreen` | `boolean` | `false` | `autoPlay` 为 `false` 时，是否渲染首帧。 |
| `cleanAssetsCache` | `boolean` | `false` | 加载新动画前是否清除旧资源缓存。 |
| `uniBlendMode` | `boolean` | `false` | 是否开启统一的标准混合模式以优化性能。 |
| `positionOffset` | `{ x?: string \| number; y?: string \| number }` | - | 动画在画布上的位置偏移。`x` / `y` 可为数字（CSS 像素）或带 `%` 的字符串，相对画布宽高换算；正方向为 **x 向右、y 向上**。 |
| `assets` | `object` | - | **必需**，资源配置对象。 |
| `hooks` | `object` | - | 回调函数钩子。 |
| `filters` | `ISpineFilters` | - | 滤镜配置。 |

## `assets` 对象 {#assets}

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `useKTX2` | `boolean` | `false` | 是否使用 KTX2 纹理格式。 |
| `basePath` | `string` | `''` | 资源的基础路径，会拼接到 `skel` 和 `atlas` 前。 |
| `skel` | `string` | - | **必需**，`.json` 或 `.skel` 骨骼文件的路径。 |
| `atlas` | `string` | - | **必需**，`.atlas` 纹理集文件的路径。 |
| `fileAlias` | `Record<string, string>` | - | 文件别名，用于替换资源路径。注意：要么不写，要么一定要写全 atlas 里用到的所有图片，且正确，否则会加载报错。 |
| `textures` | `Array<string \| Record<string, string>>` | - | 额外加载的自定义纹理 URL 列表，可用于插槽图片替换。注意：纹理图的 URL 不会自动拼接 basePath。 |

## `hooks` 对象 {#hooks}

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `onBeforeLoad` | `() => void` | 资源开始加载前的回调。 |
| `onLoaded` | `(instance?: SpineInstance) => void` | 资源加载完成后的回调。 |
| `onComplete` | `(trackEntry?: TrackEntry) => void` | 动画播放完成一次的回调。 |
| `onEnd` | `(trackEntry?: TrackEntry) => void` | 动画播放结束（不再循环）的回调。 |
| `onEvent` | `(event?: SpineEvent, trackEntry?: TrackEntry) => void` | 监听到 Spine 事件时的回调。 |
| `onFirstDraw` | `(instance?: SpineInstance) => void` | 动画首帧绘制完成后的回调。 |

::: tip
如需更多事件监听，请获取实例的 `animationState`，并监听相关事件。
:::

## `filters` 对象 (ISpineFilters) {#filters}

| 选项 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `type` | `ShaderType` | `'none'` | 滤镜类型。 |
| `params` | `object` | - | 滤镜参数配置。 |

### `params` 对象

| 选项 | 类型 | 描述 |
| --- | --- | --- |
| `blurSize` | `number` | 模糊滤镜的模糊大小（当 `type` 为 `'blur'` 时）。 |
| `grayscaleLight` | `number` | 灰度滤镜的亮度（当 `type` 为 `'grayscale'` 时）。 |
| `customFragmentShader` | `string` | 自定义着色器片段代码（当 `type` 为 `'custom'` 时）。 |

**ShaderType 枚举值：**
- `'none'` - 无滤镜
- `'blur'` - 模糊效果
- `'grayscale'` - 灰度效果
- `'custom'` - 自定义着色器