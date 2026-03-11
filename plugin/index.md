# 插件系统

`spine-web-player` 提供了一个插件系统，允许您扩展其核心功能。目前主要用于日志和事件上报，帮助您将播放器内部的警告和错误信息接入到您自己的监控体系中。

## 导入 {#import}

```ts
import { SpinePlugins } from 'spine-web-player';
```

## 核心方法 {#methods}

::: warning
- 由于插件可以插入多个且不会被覆盖，为防止重复插入，请务必在不需要时及时清理掉！
- 如果是在Vue/React等Spa框架的入口文件处使用，在能保证插件不会因为组件多次Mounted而重复插入的情况下，可不用清理逻辑。
:::

### `use(plugin: IPlugin)` {#use}
通过导入库暴露的 `use` 方法，您可以注册一个自定义插件。该方法接收一个插件对象作为参数，此函数将在播放器内部触发特定事件（如警告或错误）时被调用。

- **`plugin`**: 一个插件对象，用于接收和处理上报的事件。
  - **`reporter: (type: ReportType, message: string, data?: any) => void`**: 上报插件
  - **`type: ReportType`**: 上报的类型，目前支持：
    - `'warning'`: 警告事件。
    - `'error'`: 错误事件。
  - **`message: string`**: 上报的核心信息或摘要。
  - **`data?: any`**: (可选) 附带的详细数据，可以是任何类型。

### `clear(plugin: IPlugin)` {#clear}
- 清除指定插件

### `clearAll()` {#clearAll}
- 清除所有插件



## 使用示例 {#example}

在您的项目入口文件或初始化 `SpinePlayer` 之前，调用 `use` 方法来注册您的上报逻辑。

### 示例：接入内部监控系统

假设您有一个名为 `myReporter` 的内部监控服务。

```typescript
import { SpinePlugins } from 'spine-web-player';
import myReporter from './utils/my-reporter'; // 您的上报服务

// 如果使用清理逻辑，一定要防范对象内存指向问题！
const myReporterPlugin = { 
  reporter: (type, message, data) => {
    // 格式化数据并上报
    myReporter.log({
      level: type.includes('error') ? 'error' : 'warning',
      message: `[SpinePlayer] ${message}`,
      details: data,
    });
  }
}

// 注册插件
SpinePlugins.use(myReporterPlugin);

// 在注册插件之后，再创建 SpinePlayer 或 SpineManage 实例
// import SpinePlayer from 'spine-web-player';
// const player = new SpinePlayer(...);

// 在不需要时及时清理掉
SpinePlugins.clear(myReporterPlugin);

// 或者在确认逻辑安全的情况下，可全部清理
SpinePlugins.clearAll();
```


## 最佳实践 {#best}

- **尽早注册**：确保在创建任何 `SpinePlayer` 或 `SpineManage` 实例之前调用 `use` 方法，以捕获所有初始化阶段可能发生的事件。
- **错误处理**：在您的插件函数内部添加 `try...catch` 块，以确保上报逻辑的失败不会影响到 `spine-web-player` 的正常运行。
- **多个插件**：您可以多次调用 `use` 方法来注册多个插件。所有注册的插件都会按照注册顺序依次执行。

```typescript
// 注册第一个插件，用于控制台输出
SpinePlugins.use({ 
  reporter: (type, message, data) => {
    console.log('Plugin 1:', { type, message, data });
  }
});

// 注册第二个插件，用于远程上报
SpinePlugins.use({ 
  reporter: (type, message, data) => {
    // ... 上报到服务器
  }
});
```
