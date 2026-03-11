import { defineConfig } from 'vitepress'
import basicItems from './basic.conf'
import vueItems from './vue.conf'
import mutiItems from './muti.conf'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "spine-web-player",
  description: "一个 Spine 动画 Web端 播放器",

  themeConfig: {
    search: {
      provider: 'local'
    },

    nav: [
      { text: '快速开始', link: '/guide/getting-started.html', activeMatch: '/guide/' },
      { text: 'API文档', link: '/api/basic-usage.html', activeMatch: '/api/' },
      { text: '工具方法', link: '/utils/index.html', activeMatch: '/utils/' },
      { text: '插件', link: '/plugin/index.html', activeMatch: '/plugin/' },
      { 
        text: '纹理压缩', 
        items: [
          { text: '使用纹理压缩', link: '/more/use-ktx2.html', activeMatch: '/ktx2/' },
          { text: '格式转换工具', link: '/more/convert-astc.html', activeMatch: '/ktx2/' },
          { text: '为什么选择astc', link: '/more/why-astc.html', activeMatch: '/ktx2/' },
        ]
      },
      { text: '更新日志', link: '/changelog/4.2.html', activeMatch: '/changelog/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '快速开始',
          items: [
            {
              text: '安装使用',
              link: '/guide/getting-started',
              collapsed: false,
              items: [
                { text: '安装', link: '/guide/getting-started#intasll' },
                { text: '版本说明', link: '/guide/getting-started#version' },
                { text: '基本用法', link: '/guide/getting-started#basic' },
              ]
            },
            { text: 'TS类型使用', link: '/guide/ts-type' },
          ]
        }
      ],
      '/api/': [
        {
          text: 'API文档',
          items: [
            { 
              text: '基础使用方式', 
              link: '/api/basic-usage',
              collapsed: false,
              items: basicItems
            },
            { 
              text: 'Vue组件方式', 
              link: '/api/vue-component',
              collapsed: false,
              items: vueItems
            },
            { 
              text: '高级使用方式',
              link: '/api/advanced-usage',
              collapsed: false,
              items: mutiItems
            },
            { 
              text: '加载spine配置', 
              link: '/api/common-config',
              collapsed: false,
              items: [
                { text: '主要配置项', link: '/api/common-config#main' },
                { text: 'assets对象', link: '/api/common-config#assets' },
                { text: 'hooks对象', link: '/api/common-config#hooks' },
              ]
            }
          ]
        }
      ],
      '/plugin/': [
        {
          text: '插件系统',
          items: [
            { text: '导入', link: '/plugin/index.html#import' },
            { 
              text: '核心方法 ', 
              link: '/plugin/index.html#methods',
              collapsed: false,
              items: [
                { text: 'use', link: '/plugin/index.html#use' },
                { text: 'clear', link: '/plugin/index.html#clear' },
                { text: 'clearAll', link: '/plugin/index.html#clearAll' },
              ]
            },
            { text: '使用示例 ', link: '/plugin/index.html#example' },
            { text: '最佳实践 ', link: '/plugin/index.html#best', },
          ]
        }
      ],
      '/utils/': [
        {
          text: '工具方法',
          items: [
            { text: '导入', link: '/utils/index.html#import' },
            {
              text: '工具函数',
              items: [
                { text: 'getRandomUUID', link: '/utils/index.html#getRandomUUID', },
                { text: 'viewportBound', link: '/utils/index.html#viewportBound' },
                { text: 'remBound', link: '/utils/index.html#remBound' },
                { text: 'getTextImage', link: '/utils/index.html#getTextImage' },
              ]
            }
          ]
        }
      ],
      '/changelog/': [
        {
          text: '更新日志',
          items: [
            { text: '版本4.2.x', link: '/changelog/4.2.html' },
            { text: '版本4.1.x', link: '/changelog/4.1.html' },
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/SpinePlayer/spine-player' }
    ]
  }
})
