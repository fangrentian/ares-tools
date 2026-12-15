# Ares Tools

> 基于 pnpm workspace 管理的 Monorepo 工具库集合

## 📤 发布到 npm

本项目使用 [Changesets](https://github.com/changesets/changesets) 进行版本管理和发布流程。

### 发布前准备

**步骤 1：登录 npm**

```bash
# 登录 npm 仓库
pnpm login

# 或者指定 registry
pnpm login --registry=https://registry.npmjs.org/
```

> 如果配置的 `registry` 不是 `https://registry.npmjs.org/` , 比如当前配置的是 `https://registry.npmmirror.com/` , 可以先切换到 `https://registry.npmjs.org/` , 操作完成后切换回原来的 `registry`; 参照如下命令:

# 切换到官方 registry（发布前建议切换）
```bash
pnpm config set registry https://registry.npmjs.org/
```

# 切换回国内镜像（发布后可切回）
```bash
pnpm config set registry https://registry.npmmirror.com/
```

> **提示**：登录成功后可使用 `pnpm whoami` 验证当前登录状态。

**步骤 2：检查包状态**

确保要发布的包满足以下条件：
- ✅ `"private"` 字段未设置或为 `false`（私有包不会发布到 npm）
- ✅ 已正确配置 `main`、`module`、`types`、`exports` 等入口字段

### 版本管理流程

#### 1. 创建 Changeset

当你对代码进行了修改，准备发布新版本时，首先创建 changeset：

```bash
pnpm changeset
```

这会启动交互式命令行，你需要：

1. **选择要发布的包**（使用空格键选择，回车确认）

2. **选择版本更新类型**（使用方向键 ↑↓ 选择包，回车确认, 不选择包直接回车会依次选择`major`->`minor`->`patch`）：
   - `major` - 主版本号（不兼容的 API 修改）
   - `minor` - 次版本号（向下兼容的功能性新增）
   - `patch` - 修订号（向下兼容的问题修正）

3. **填写变更说明**：用简短的文字描述本次修改的内容
4. 确认操作(会提示:  `Is this your desired changeset? (Y/n) · true`)

确认创建完成后，会在 `.changeset/` 目录下生成一个 Markdown 文件，例如：

```markdown
---
"ares-styled-logger": minor
"ares-axios-service": patch
---

- 新增 xxx 功能
- 修复 xxx 问题
```

#### 2. 版本更新

当准备发布时，运行版本更新命令：

```bash
pnpm changeset version
```

这个命令会执行以下操作：
- 根据 `.changeset/` 目录中的变更文件，自动更新各包的 `package.json` 版本号
- 自动生成或更新各包的 `CHANGELOG.md` 变更日志
- 删除已应用的 changeset 文件

> **注意**：此步骤必须在发布之前执行。

#### 3. 提交代码

将 changeset 文件和代码修改一起提交：

```bash
git add .
git commit -m "feat: 添加新功能"
git push
```

> **提示**：提交代码的时机是灵活的。你可以先提交代码再创建 changeset，也可以一起提交。

#### 4. 发布到 npm

当版本号更新完成后，即可发布到 npm：

```bash
# 方式一：使用 changesets 发布（推荐）
pnpm changeset publish

# 方式二：使用 pnpm 递归发布
pnpm publish -r
```

> **注意**：以上两种方式选择其一即可。`pnpm changeset publish` 会自动读取 changesets 配置并发布所有标记的包；`pnpm publish -r` 会递归发布 workspace 中所有非私有的包。

### 发布单个包

如果你想手动发布单个包（不通过 changesets 流程），按以下步骤操作：

```bash
# 步骤 1：进入包目录
cd packages/styled-logger

# 步骤 2：更新版本号（选择其一并更新 package.json 中的版本号）
pnpm version patch  # 修订号：1.0.0 → 1.0.1
# 或
pnpm version minor  # 次版本号：1.0.0 → 1.1.0
# 或
pnpm version major  # 主版本号：1.0.0 → 2.0.0
# 或
pnpm version 1.2.3  # 直接指定具体版本号

# 步骤 3：发布到 npm
pnpm publish
```

> **注意**：必须先更新版本号再发布。`pnpm version` 会更新 `package.json` 中的版本号并创建 git tag，`pnpm publish` 会使用更新后的版本号进行发布。如果顺序颠倒，发布的将是旧版本号。

### 版本发布策略

根据 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)，版本号格式为 `主版本号.次版本号.修订号`：

- **PATCH（修订号）**：1.0.0 → 1.0.1，用于向下兼容的问题修复
- **MINOR（次版本号）**：1.0.0 → 1.1.0，用于向下兼容的新功能
- **MAJOR（主版本号）**：1.0.0 → 2.0.0，用于不兼容的 API 修改

### 发布检查清单

发布前请按顺序确认以下事项：

- [ ] **步骤 1**：代码已提交并推送到远程仓库
- [ ] **步骤 2**：已创建 changeset 并说明变更内容（使用 `pnpm changeset`）
- [ ] **步骤 3**：已运行 `pnpm changeset version` 更新版本号
- [ ] **步骤 4**：已登录 npm（使用 `pnpm whoami` 检查）
- [ ] **步骤 5**：检查 `package.json` 中的版本号正确
- [ ] **步骤 6**：检查 `CHANGELOG.md` 已更新

## 🗑️ 删除已发布的 npm 版本

当误发布或需要移除某个历史版本时，可按以下流程操作。

### 1. 确认版本状态

删除前先查看线上已发布的版本及发布时间：

```bash
# 查看所有已发布版本
npm view <包名> versions --json

# 查看各版本发布时间（用于判断是否在 72 小时内）
npm view <包名> time --json
```

### 2. 切换官方 registry 并登录

删除操作必须在官方源上执行：

```bash
pnpm config set registry https://registry.npmjs.org/
pnpm login
```

### 3. 删除指定版本（unpublish）

```bash
npm unpublish <包名>@<版本号>
# 例如：npm unpublish ares-shared@0.0.0-stage
```

> **注意**：npm 的 `unpublish` 有严格限制：
> - 版本发布超过 **72 小时** 后无法删除，会报错 `must be unpublished within 72 hours`；
> - 版本若已被其他包依赖，无法删除；
> - 若该版本是包的唯一版本，无法删除（npm 不允许把包删成空包）。

### 4. 超时无法删除 → 使用废弃标记（deprecate）

超过 72 小时后无法物理删除，应改用废弃标记：

```bash
npm deprecate <包名>@<版本号> "废弃原因"
# 例如：npm deprecate ares-shared@0.0.0-stage "该版本为误发布的 stage 版本，请勿使用"
```

> **说明**：`deprecate` 不会真正删除版本，但会在用户安装该版本时显示警告，并在版本列表中标记为 deprecated。这是 npm 出于供应链安全考虑的设计。

## 🔧 Changesets 配置

配置文件位于 [.changeset/config.json](.changeset/config.json)：

```json
{
  "$schema": "https://unpkg.com/@changesets/config@3.1.2/schema.json",
  "changelog": "@changesets/cli/changelog",
  "commit": false,
  "fixed": [],
  "linked": [],
  "access": "public",
  "baseBranch": "main",
  "updateInternalDependencies": "patch",
  "ignore": ["test", "test-vue"]
}
```

### 配置说明

- **access**: `public` - 发布为公开包（如果是组织私有包可改为 `restricted`）
- **baseBranch**: `main` - 基于 main 分支进行版本管理
- **updateInternalDependencies**: `patch` - 内部依赖更新时使用 patch 版本
- **ignore**: 忽略 `test` 和 `test-vue` 包，不纳入版本管理

## 📝 常用命令

```bash
# 安装依赖
pnpm install

# 构建所有包
pnpm build

# 创建 changeset
pnpm changeset

# 版本更新
pnpm changeset version

# 发布
pnpm changeset publish

# 检查包状态
pnpm list -r --depth=0

# 删除已发布的版本（pnpm 10.x 不支持，需用 npm；pnpm 11+ 可用 pnpm unpublish）
npm unpublish <包名>@<版本号>

# 废弃已发布的版本（超过 72 小时无法删除时使用；pnpm 11+ 可用 pnpm deprecate）
npm deprecate <包名>@<版本号> "废弃原因"
```

## 🔄 pnpm 与 npm 命令对照

如果你习惯使用 npm，可以参考以下命令对照表：

| 功能 | pnpm 命令 | npm 命令 | 说明 |
|------|-----------|----------|------|
| 安装依赖 | `pnpm install` | `npm install` | 功能相同 |
| 登录 npm | `pnpm login` | `npm login` | 功能相同 |
| 验证登录 | `pnpm whoami` | `npm whoami` | 功能相同 |
| 更新版本 | `pnpm version patch` | `npm version patch` | 功能相同 |
| 发布包 | `pnpm publish` | `npm publish` | 功能相同 |
| 删除已发布版本 | `pnpm unpublish <包名>@<版本>`（需 pnpm 11+） | `npm unpublish <包名>@<版本>` | 发布 72 小时内且未被依赖才可删除 |
| 废弃已发布版本 | `pnpm deprecate <包名>@<版本> "原因"`（需 pnpm 11+） | `npm deprecate <包名>@<版本> "原因"` | 超时无法删除时使用 |
| 创建 changeset | `pnpm changeset` | ❌ 不支持 | changesets 专用命令 |
| 版本更新 | `pnpm changeset version` | ❌ 不支持 | changesets 专用命令 |
| 发布所有包 | `pnpm changeset publish` | ❌ 不支持 | changesets 专用命令 |
| 递归发布 | `pnpm publish -r` | `npm publish -w` | npm 使用 workspace 参数 |
| 列出所有包 | `pnpm list -r --depth=0` | `npm ls --workspaces` | 列出 workspace 中的包 |

> **建议**：由于本项目使用 pnpm workspace 管理，且已配置 volta 锁定 pnpm 版本，建议统一使用 pnpm 命令以确保一致性和稳定性。
