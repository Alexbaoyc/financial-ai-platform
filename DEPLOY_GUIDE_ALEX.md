# 🚀 快速部署指南 - Alexbaoyc

## 您的GitHub仓库地址

```
https://github.com/Alexbaoyc/financial-ai-platform.git
```

---

## 步骤1：在本地执行（复制粘贴即可）

打开终端，在项目目录下执行以下命令：

```bash
# 进入项目目录
cd financial-ai-platform

# 添加远程仓库（已经初始化过git了）
git remote add origin https://github.com/Alexbaoyc/financial-ai-platform.git

# 重命名分支为main（与GitHub默认一致）
git branch -M main

# 推送代码到GitHub（会要求输入用户名和密码）
git push -u origin main
```

**注意**：如果这是您第一次推送代码到GitHub，系统会要求输入GitHub的用户名和密码（或个人访问令牌）。

---

## 步骤2：在GitHub创建仓库

如果GitHub上还没有这个仓库：

1. 打开浏览器访问：**https://github.com/Alexbaoyc**
2. 点击右上角的 **"+"** → **"New repository"**
3. 仓库名称填写：`financial-ai-platform`
4. 选择 **"Public"**（公开）或 **"Private"**（私有）
5. **不要**勾选 "Initialize this repository with a README"
6. 点击 **"Create repository"**
7. 按照上面的命令推送代码

---

## 步骤3：在Vercel部署

1. 打开浏览器访问：**https://vercel.com**
2. 点击 **"Add New"** → **"Project"**
3. 选择 **"Import Git Repository"**
4. 在搜索框输入 `financial-ai-platform` 或选择列表中的仓库
5. Framework Preset会自动识别为 **Vite**，保持默认
6. 点击 **"Deploy"**
7. 等待部署完成（约30秒-1分钟）

---

## 步骤4：绑定自定义域名

1. 部署成功后，点击进入项目
2. 选择 **"Settings"** → **"Domains"**
3. 输入您的域名（例如：`ai.yourdomain.com`）
4. 在您的域名服务商处添加DNS记录：
   ```
   类型: CNAME
   主机记录: ai（或@）
   记录值: cname.vercel-dns.com
   ```
5. 等待DNS生效（约5分钟-24小时）

---

## ✅ 完整命令清单

复制下方所有命令，在终端一次性粘贴执行：

```bash
cd financial-ai-platform
git remote add origin https://github.com/Alexbaoyc/financial-ai-platform.git
git branch -M main
git push -u origin main
```

---

## 🎯 下一步行动

| 步骤 | 操作 | 状态 |
|------|------|------|
| 1 | 在GitHub创建仓库（如果还没有） | ⏳ |
| 2 | 执行上面的命令推送代码 | ⏳ |
| 3 | 在Vercel导入并部署 | ⏳ |
| 4 | 绑定自定义域名 | ⏳ |

---

## 📞 遇到问题？

**问题1：git push需要用户名密码？**
- 推荐使用个人访问令牌（Personal Access Token）代替密码
- 在GitHub → Settings → Developer settings → Personal access tokens 创建

**问题2：找不到仓库？**
- 确保在GitHub上先创建仓库，或者使用新仓库名称

**问题3：Vercel无法导入？**
- 确保GitHub仓库是公开的，或者在Vercel授权访问私有仓库

---

## 🎉 部署成功后

您的智能金融对话平台将会上线！访问Vercel提供的临时域名即可使用，例如：
```
https://financial-ai-platform.vercel.app
```

然后绑定您购买的域名即可使用自己的域名访问！

---

**创建日期**: 2026-05-09
**项目**: 智能金融对话平台
**作者**: MiniMax Agent