import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  ignoreDeadLinks: true,
  title: 'YourAI 使用文档',
  description: 'YourAI AI 编程工具使用指南 · 只支持CodeX',
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '使用指南', link: '/guide/registration' },
      { text: 'Node 安装', link: '/node/windows' },
      { text: '配置工具', link: '/tools/cc-switch' },
      {
        text: 'AI 编程工具',
        items: [
          { text: 'CodeX', link: '/deploy/codex' },
        ],
      },
      {
        text: '第三方应用',
        items: [
          { text: 'Hapi 远程控制', link: '/apps/hapi' },
          { text: 'Alma 客户端', link: '/apps/alma' },
          { text: 'CherryStudio 客户端', link: '/apps/cherry-studio' },
          { text: 'OpenCode', link: '/apps/opencode' },
          { text: 'OpenClaw', link: '/apps/openclaw' },
        ],
      },
      { text: '支持与 FAQ', link: '/support/faq' },
    ],
    sidebar: {
      '/intro/': [
        {
          text: '快速开始',
          items: [
            { text: '欢迎使用', link: '/intro/welcome' },
          ],
        },
      ],
      '/guide/': [
        {
          text: '使用指南',
          items: [
            { text: '注册账号', link: '/guide/registration' },
            { text: '创建专属 Key', link: '/guide/create-key' },
            { text: '充值', link: '/guide/recharge' },
            { text: '修改令牌设置', link: '/guide/modify-token' },
          ],
        },
      ],
      '/node/': [
        {
          text: 'Node.js 环境安装',
          items: [
            { text: 'Windows 平台', link: '/node/windows' },
            { text: 'macOS 平台', link: '/node/macos' },
            { text: 'Linux 平台', link: '/node/linux' },
          ],
        },
      ],
      '/tools/': [
        {
          text: '快速配置工具',
          items: [
            { text: 'CC-Switch', link: '/tools/cc-switch' },
          ],
        },
      ],
      '/deploy/': [
        {
          text: 'AI 编程工具部署',
          items: [
            { text: 'CodeX', link: '/deploy/codex' },
          ],
        },
      ],
      '/apps/': [
        {
          text: '第三方应用',
          items: [
            { text: 'Hapi 远程控制', link: '/apps/hapi' },
            { text: 'Alma 客户端', link: '/apps/alma' },
            { text: 'CherryStudio 客户端', link: '/apps/cherry-studio' },
            { text: 'OpenCode', link: '/apps/opencode' },
            { text: 'OpenClaw', link: '/apps/openclaw' },
          ],
        },
      ],
      '/skills/': [
        {
          text: ' 官方优质项目',
          items: [
            { text: 'ikunimage AI 生图', link: '/skills/ikunimage' },
            { text: 'ikuncode-aimcp 统一 MCP', link: '/skills/ikuncode-aimcp' },
          ],
        },
      ],
      '/support/': [
        {
          text: '其他',
          items: [
            { text: '支持与 FAQ', link: '/support/faq' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/farion1231/cc-switch' },
    ],
    footer: {
      message: '和谐、友善、互助、开心',
      copyright: 'Copyright © 2025 IKunCode',
    },
    search: {
      provider: 'local',
    },
  },
})
