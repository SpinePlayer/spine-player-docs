# SpineTools

`SpineTools` 提供了一些spine播放过程中常用的工具方法。

## 导入 {#import}

```ts
import { SpineTools } from 'spine-web-player';
```


## 工具函数 {#methods}

### `getRandomUUID()` {#getRandomUUID}
生成一个基于时间戳和随机数的UUID字符串。

- **示例：**
  ```ts
  import { SpineTools } from 'spine-web-player';
  const uuid = SpineTools.getRandomUUID(); // 例如: "lq1x2y3z_abc123def"
  ```

###  `viewportBound(bound, viewportWidth)` {#viewportBound}
将`viewport`单位的边界转换为`px`单位。

- **参数：**
  - `bound: IBound` - 包含x、y、width、height的边界对象
  - `viewportWidth: number` - 设计稿基准，如按照宽度750px基准开发，传入750即可
- **返回值：**
  - `IBound` - 转换后的像素单位边界对象

- **类型定义：**
  ```typescript
  interface IBound {
    x: number;      // X坐标
    y: number;      // Y坐标
    width: number;  // 宽度
    height: number; // 高度
  }
  ```

- **示例：**
  ```ts
  import { SpineTools } from 'spine-web-player';
  const viewportBound = { x: 10, y: 20, width: 100, height: 200 };
  const pixelBound = SpineTools.viewportBound(viewportBound, 750);
  ```

###  `remBound(bound, rootValue)` {#remBound}
将`rem`单位的边界转换为`px`单位。

- **参数：**
  - `bound: IBound` - 包含x、y、width、height的边界对象
  - `rootValue: number` - 换算rem的根值，如100
- **返回值：**
  - `IBound` - 转换后的像素单位边界对象

- **示例：**
  ```ts
  import { SpineTools } from 'spine-web-player';
  const remBound = { x: 1, y: 2, width: 10, height: 20 };
  const pixelBound = SpineTools.remBound(remBound, 16);
  ```

###  `getTextImage(text, config)` {#getTextImage}
将文字转换为图片（DataURL格式）。

- **参数：**
  - `text: string` - 要转换的文字内容，强制换行使用换行符`\n`
  - `config?: IFontConfig` - 字体配置选项（可选）
- **返回值：**
  - `string` - 图片的DataURL字符串

- **类型定义：**
  ```typescript
  interface IFontConfig {
    width?: number;
    height?: number;
    lineHeight?: number;
    fontSize?: number;
    fontWeight?: number | string;
    color?: string;
    textBaseline?: CanvasTextBaseline;
    textAlign?: CanvasTextAlign;
    fontFamily?: string;
    shadow?: {
      color?: string;
      blur?: number;
      offsetX?: number;
      offsetY?: number;
    }
  }
  ```

- **配置选项 (IFontConfig)：**

  | 属性 | 类型 | 默认值 | 描述 |
  |------|------|--------|------|
  | `width` | `number` | `120` | 画布宽度 |
  | `height` | `number` | `32` | 画布高度 |
  | `lineHeight` | `number` | `32` | 行高 |
  | `fontSize` | `number` | `28` | 字体大小 |
  | `fontWeight` | `number \| string` | `400` | 字体粗细 |
  | `color` | `string` | `'#000000'` | 字体颜色 |
  | `textBaseline` | `CanvasTextBaseline` | `'middle'` | 文字基线对齐方式 |
  | `textAlign` | `CanvasTextAlign` | `'center'` | 文字水平对齐方式 |
  | `fontFamily` | `string` | `'PingFang SC'` | 字体族 |
  | `shadow` | `object` | `undefined` | 阴影配置 |

- **阴影配置 (shadow)：**

  | 属性 | 类型 | 默认值 | 描述 |
  |------|------|--------|------|
  | `color` | `string` | `'rgba(0, 0, 0, 0.5)'` | 阴影颜色 |
  | `blur` | `number` | `6` | 阴影模糊半径 |
  | `offsetX` | `number` | `0` | 阴影X偏移 |
  | `offsetY` | `number` | `0` | 阴影Y偏移 |

- **示例：**
  ```ts
  import { SpineTools } from 'spine-web-player';
  
  // 基础用法
  const imageUrl = SpineTools.getTextImage('Hello World');

  // 自定义配置
  const imageUrl = SpineTools.getTextImage('Hello World', {
    width: 200,
    height: 50,
    fontSize: 24,
    color: '#ff0000',
    fontFamily: 'Arial',
    shadow: {
      color: 'rgba(0, 0, 0, 0.3)',
      blur: 4,
      offsetX: 2,
      offsetY: 2
    }
  });
  ```