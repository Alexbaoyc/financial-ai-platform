---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: b4c326ea4d78af3cf0ded5ea2562d5cc
    PropagateID: b4c326ea4d78af3cf0ded5ea2562d5cc
    ReservedCode1: 304502202e9cd71e2ec4d200da0fe1375758cafc9bacb79bb4cf84e2aa04d70c92856bd5022100f8ac02559f5feb95b56c958ee430a8ca1852867e3dda947492523244d517f3c9
    ReservedCode2: 304502200c6d2cd6bd1f3bf4d6c599e81443dcdf0d868d0ca7ce4ad6300bbe142041121b022100a511243001ef153f7c37bd12a46eb78344d7c9fbf644e746424cc8b2ddad348a
---

# 💻 如何打开终端并执行Git命令

## 方法1：使用VSCode（最简单，推荐！）

### 第一步：打开VSCode
1. 按键盘上的 **Windows键**（左下角带Windows图标的键）
2. 搜索 **"VSCode"** 或 **"Visual Studio Code"**
3. 点击打开

### 第二步：打开项目文件夹
1. VSCode打开后，点击左上角 **"文件"** → **"打开文件夹"**
2. 找到并选择 **`financial-ai-platform`** 文件夹
3. 点击 **"选择文件夹"**

### 第三步：打开终端
1. 在VSCode顶部菜单，点击 **"终端"**
2. 选择 **"新建终端"**
3. 或者直接按键盘快捷键：**Ctrl + Shift + `**（反引号）

### 第四步：执行命令
在底部打开的终端窗口中，**依次复制粘贴**以下命令，按回车执行：

```bash
git branch -M main
git push -u origin main
```

---

## 方法2：使用Windows命令提示符（CMD）

### 第一步：打开命令提示符
1. 按 **Windows键 + R**
2. 输入 **`cmd`**
3. 按回车

### 第二步：进入项目目录
在黑色窗口中输入（注意路径）：

```bash
cd Desktop\financial-ai-platform
```

**如果没有在桌面**，可能需要：
```bash
cd Downloads\financial-ai-platform
```

或者先查看桌面有什么：
```bash
dir Desktop
```

### 第三步：执行命令
依次执行：

```bash
git branch -M main
git push -u origin main
```

---

## 方法3：使用Git Bash（专门为Git设计）

### 第一步：安装Git Bash（如果还没有）
1. 访问 https://git-scm.com/download/win
2. 下载 Windows 版本
3. 双击安装，一路点"Next"即可

### 第二步：打开Git Bash
1. 按 **Windows键**
2. 搜索 **"Git Bash"**
3. 点击打开

### 第三步：进入项目目录
```bash
cd Desktop/financial-ai-platform
```

### 第四步：执行命令
```bash
git branch -M main
git push -u origin main
```

---

## 方法4：使用PowerShell

### 第一步：打开PowerShell
1. 按 **Windows键 + X**
2. 选择 **"Windows PowerShell"**

### 第二步：进入项目目录
```bash
cd Desktop\financial-ai-platform
```

### 第三步：执行命令
```bash
git branch -M main
git push -u origin main
```

---

## 📝 执行命令时的注意事项

### 1. 遇到用户名提示
```
Username for 'https://github.com':
```
→ 输入您的GitHub用户名：**Alexbaoyc**
→ 按回车

### 2. 遇到密码提示
```
Password for 'https://Alexbaoyc@github.com':
```
→ **重要**：这里要输入**GitHub个人访问令牌**，不是密码！

**如何获取令牌：**
1. 打开 https://github.com/settings/tokens
2. 点击 **"Generate new token (classic)"**
3. 勾选 **"repo"** 权限
4. 点击 **"Generate token"**
5. **立即复制**令牌（只会显示一次！）

### 3. 成功的样子
```
Enumerating objects: 28, done.
Counting objects: 100% (28/28), done.
Delta compression using up to 8 threads
Compress objects: 100% (26/26), done.
Writing objects: 100% (28/28), done
remote: Resolving deltas: 100% (14/14), done.
To https://github.com/Alexbaoyc/financial-ai-platform.git
 * [new branch]      main -> main
```

---

## ❓ 常见问题

### Q: 找不到financial-ai-platform文件夹？
**A:** 您需要先下载项目。回到我之前的指导，先下载项目文件夹到本地。

### Q: git命令找不到？
**A:** 说明没安装Git。请先安装Git：https://git-scm.com/download/win

### Q: 输入密码时看不到任何字符？
**A:** 正常现象，终端不会显示密码，放心输入后按回车。

### Q: 推送失败？
**A:** 检查错误信息，通常是：
- 用户名/密码错误
- 仓库不存在（需要先在GitHub创建）
- 没有网络连接

---

## 🎯 现在请告诉我

您的电脑上现在有什么软件？
- VSCode
- 已经安装过Git
- 什么都没有，需要安装

我可以根据您的情况提供更具体的指导！
