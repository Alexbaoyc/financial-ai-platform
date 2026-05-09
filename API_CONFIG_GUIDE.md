# MiniMax API 配置指南

## 您的API密钥

您提供的API密钥格式：`sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY`

## ❌ 缺失信息：Group ID

您需要额外获取 **Group ID** 才能正常使用API服务。

### 如何获取Group ID

#### 方法1：从MiniMax开放平台获取

1. 访问 **https://platform.minimax.chat/**
2. 登录您的账户
3. 在左侧菜单找到 **"开发者中心"** → **"账户信息"**
4. 找到 **Group ID**（通常是一串数字，如：`1234567890123456789`）

#### 方法2：从API响应中获取

创建API密钥后，Group ID通常会显示在密钥管理页面。

#### 方法3：联系MiniMax客服

如果您在平台上找不到Group ID，可以：
- 查看平台的帮助文档
- 联系MiniMax技术支持
- 在开发者社区提问

## API密钥格式说明

您提供的密钥格式 `sk-api-xxx` 是MiniMax的新版API密钥格式，代码已配置支持此格式。

| 字段 | 说明 | 状态 |
|------|------|------|
| API密钥 | `sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY` | ✅ 已配置 |
| Group ID | 缺失 | ❌ 需要获取 |

## 下一步操作

### 1. 获取Group ID

请按照上述方法获取您的Group ID。

### 2. 更新应用配置

获取Group ID后，在应用的设置界面中配置：

1. 打开应用
2. 点击左侧齿轮图标（设置）
3. 在弹出窗口中填写：
   - **API密钥**：`sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY`
   - **Group ID**：填写您获取的Group ID
4. 点击 **保存配置**

### 3. 测试连接

配置完成后，尝试发送一条消息测试API是否正常工作。

## 常见问题

### Q: 为什么需要Group ID？

A: Group ID是MiniMax API的必需参数，用于标识您的组织/项目，并帮助平台进行用量统计和权限管理。

### Q: Group ID在哪里显示？

A: Group ID通常在：
- 开发者中心首页
- 账户信息页面
- API密钥创建后的显示页面

### Q: API密钥格式是什么？

A: MiniMax API密钥格式为：
- 旧版：`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`（JWT格式）
- 新版：`sk-api-xxx`（您提供的格式）

### Q: 如何确认我的Token Plan额度？

A: 登录MiniMax开放平台后，在"开发者中心" → "用量统计"中可以查看剩余额度。

## 快速参考

```javascript
// API配置示例
const config = {
  apiKey: 'sk-api-7657vQBKrvG4rz88t9wum-uskLp7M175Pl9Uko71gyOm7YtycYzJ0J0uteM_ER_uQNll3ZjT24edsHPBiGDS-V4Mw_mqy0sU1ULg57k2FMKVkrhqw3FsQBY',
  groupId: '1234567890123456789',  // 需要您获取
  baseUrl: 'https://api.minimax.chat'
};
```

---

**创建日期**: 2026-05-09
**更新日期**: 2026-05-09
**状态**: 等待获取Group ID
