# 如何使用纹理压缩

::: warning
- 当前只支持`astc`格式的`ktx2`文件
:::

### 1、准备好`astc`格式的`ktx2`文件

命名与当前`png`图片一致即可，且需要存放到同一目录层级下，规则如下：
```
├── textures
│   ├── demo.png
│   ├── demo.ktx2
│   ├── demo1.png
│   ├── demo2.ktx2
```

### 2、代码打开`useKTX2`开关

示例代码如下：

```ts
const spinePlayer = new SpinePlayer(canvasRef.value, {
  background: {
    color: 'rgba(255, 0, 0, 0.5)',
  }
});

await spinePlayer.loadSpine({
  assets: {
    useKTX2: true, // 这里设置为true，将会在支持`ktx2`的设备上优先加载`ktx2`文件
    skel: 'xxx.skel',
    atlas: 'xxx.atlas',
  },
})
```

### 3、降级策略

**降级策略说明：**
1. 首先检查 `useKTX2` 配置项是否开启
2. 检查设备是否支持 ASTC 压缩格式
3. 尝试加载 KTX2 文件
4. 任何环节不满足条件或失败时，自动降级使用原始 PNG 文件