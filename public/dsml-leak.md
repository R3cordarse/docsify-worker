# DSML 泄露问题解决方案

在长对话中，模型偶尔会把工具调用当成普通文本输出，聊天里出现类似下面这样的原始标签：

```text
<｜DSML｜invoke name="...">
```

这就是 **DSML 泄露**。它会导致工具没有真正执行、对话卡住，而且泄露的内容留在上下文里之后，模型还可能继续模仿这种错误格式。

下面提供两种解决方案：

- **方案一：使用 magpie**
- **方案二：使用我的插件包 或 dsh-plugin-dsml-recover 插件**

---

## 方案一：使用 magpie

### 原理

magpie 是一个运行在本机的模型网关。工具发往模型的请求会先经过 magpie，再由 magpie 转发给实际供应商。

当模型把工具调用写成 DSML 文本时，magpie 会在网关层把它识别并还原成真正的工具调用；同时也会处理历史消息里残留的泄露内容。整个过程不需要手动修改工具本身。

### 1. 下载 magpie

magpie 官网：

<https://usemagpie.ai/zh/>

Windows 直接下载：

<https://usemagpie.ai/download/windows-amd64>

### 2. 安装并启动 magpie

1. 下载 `magpie-windows-amd64.exe`
2. 运行下载好的程序
3. 启动后让 magpie 保持运行

### 3. 配置 magpie

#### 添加模型供应商

1. 打开 magpie
2. 进入 **供应商** 页面
3. 设置供应商

<img src="/assets/magpie-settings.gif" alt="magpie 设置供应商" width="100%" />

### 4. 在 DSH 里配置 magpie

<img src="/assets/dsh-magpie1.gif" alt="DSH 添加模型供应商" width="100%" />

操作步骤：

1. 打开 DSH，点击左下角的 **更多**
2. 进入 **设置**
3. 选择 **模型**
4. 点击 **添加模型供应商**
5. 点击 **自定义模型 API**
6. 填入下面的网关地址和 API Key，获取模型并配置后保存（参考上图）

网关地址 / Base URL（可点击右侧复制按钮直接复制）：

```text
http://127.0.0.1:3425
```

API Key（可点击右侧复制按钮直接复制）：

```text
magpie
```

### 5. 验证是否生效

1. 保持 magpie 运行
2. 在 DSH 里正常发起对话并使用工具
3. 打开 magpie 的 网关/用量 记录，确认能看到来自 DSH 的请求（可选）

只要请求经过 magpie，DSML 文本工具调用的识别和转换就会自动生效，不需要额外开关。

### 6. 注意事项

- **magpie 必须保持运行**：它是本地网关，退出后请求无法继续。
- **配置变更后新开会话**：切换模型或修改 magpie 配置后，建议重启工具或新开会话。
- **本地地址不要随意修改**：保持固定网关地址 `http://127.0.0.1:3425`，API Key 固定为 `magpie`。

---

## 方案二：使用我的插件包 或 dsh-plugin-dsml-recover 插件

### 1. 安装插件

1. 点击左上角 **插件** 按钮
2. 点击右上角 **添加插件**
3. 输入插件名（可点击右侧复制按钮直接复制）并安装：

```text
dshmarket
```

4. 刷新页面
5. 点击 **插件市场**
6. 搜索插件并安装（可点击右侧复制按钮直接复制）：

```text
dsh-profile-share
```

7. 刷新页面

### 2. 应用分享码

1. 点击左下角 **更多**
2. 进入 **设置**
3. 选择 **分享与同步**
4. 粘贴分享码并应用

分享码（可点击右侧复制按钮直接复制）：

```text
DSH-SHARE/1:H4sIAAAAAAACA6WUTXPjNgyG_wt6lVR92I6i07bbHnrYXtrZQzvZDiRCIiYUySEpfyTj_94h7XW8TnenaW8ARL4PCAF4hi10VQaDIwwkfgjQQV3Wm7yq87r6vW66qu3quijb6g_IwJvFDQTdM1hnRlYEHeyohwyElx_JeTYaOiiLpihzVFZiUUEGVmEYjZuhA8V62cMxg37RQpGH7s9n0DhHJeHljO6RAmSwvYhVRdsWbYRbGr7wJVtLAroRlacMSGOvoh_cQhk4s4vqD8fsGpDPrHlGle-oz60j_4pWFvUL7NPFfzPs3cyDJD0hfx-56AbJW8pn1DiRu4FWZdFcP_Gz_3aqV2LWddMk6Pkv5V6ioy-QZVEV5Qtx4iCXvvv65e_Wleir-6bF8W69qdrNullRW_V3d5vmnipsN81Qr-_78b9lve-fetZT4k4ccoua1E2N6rpYX9fos_-vaM_A4vTOi_ZsxKK-Sb-RGoweeYrdH3gms4QPHrq2LMsMZtz_eAixnVfV_aopVyn0XqKeYrBKhxyNjrz8RQdyW1TxdlOer7tHcr-FQ8rHsop0QSMuKvzE4_iRaQcdLJpHJgHH421Xj44o9xSb7KZqqzSBL-189t9StDgqJ-3EuS7da_ZXa2ad2bIgBx3QHuP72KejP-uJddoEDxmgUmZ3HQMhpnhYTLniEOGoDxdaNPY6HaDJmGicxANuWR0gg0c6ZQQZjOxocLiLxbXoUKn0l58k2yWGyFlFew6HJOxsj57OZhrYaCTNSEqKMwX0BjI4oBa0j8aCukdzLrkPjnBO6VjFms4ZDxItnwVPliCynugxN-PIA6O6jgVjlI_aJqbZI4sll2FWaSE3mzTGZkofdzRIjBstmCVwykOY5ZTQk2S5_DUp06O6uP5c0-kADxnEKfhwWsEdPMn8_a__0GtWLRPrXPhZ5Y4Gs321zf7fCn04_g0TCrMMlgYAAA
```

### 3. 注意事项

也可以只使用我的插件，方法同上安装插件部分，只需将插件名改为 `dsh-plugin-dsml-recover` 即可（如果已经按上面步骤安装插件包则忽略）：

```text
dsh-plugin-dsml-recover
```
