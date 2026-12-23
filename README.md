# EMall 网上商城前端

[后端仓库](https://github.com/Zincoid/emall-backend) · [页面路由](src/router/index.js) · [开发与预览配置](vite.config.js)

EMall 为买家和卖家提供同一个商城入口。访客可以浏览、搜索商品，买家登录后可以管理购物车、收货地址和订单，卖家则进入商家中心管理店铺、商品和订单。

前端使用 **Vue 3** 和 **Element Plus** 构建页面，使用 Vue Router 管理路由、Pinia 管理登录状态、Axios 请求后端接口。开发和构建工具为 Vite。

## 本地启动

准备 Node.js 和 npm。本项目已在 Node.js 24 下验证。先按[后端说明](https://github.com/Zincoid/emall-backend#本地启动)初始化 MySQL 并启动服务，再在前端仓库根目录运行以下命令。

```sh
npm ci
npm run dev
```

打开终端中 Vite 打印的 `Local` 地址。默认是 [http://localhost:5173](http://localhost:5173)，端口被占用时可能变为 `5174`。

### 验证前后端连接

使用项目自带的示例数据时，首页会展示 21 件商品。在搜索框输入“牛奶”并回车，应看到 5 条结果。点击商品可以查看价格、库存和所属店铺的其他商品。

## 页面入口

在注册页选择买家或卖家身份。未登录时访问购物车等需要身份验证的页面，会自动跳转到登录页。

| 使用场景 | 路径 | 主要操作 |
| --- | --- | --- |
| 浏览商城 | `/`、`/searchResult` | 按分类筛选或按关键词搜索 |
| 查看商品 | `/productDetails/:id`、`/userShop/:id` | 查看商品详情、进入店铺 |
| 注册与登录 | `/login/userRegister`、`/login` | 选择账号类型、登录 |
| 买家中心 | `/userHomePage` | 管理个人资料、收货地址和订单 |
| 购物车 | `/userHomePage/userShopCart` | 调整数量、勾选商品、核对合计 |
| 商家中心 | `/busHome` | 管理店铺、商品和销售订单 |

## 接口代理

开发和本地预览时，Vite 会去掉请求路径中的 `/api` 前缀，再转发给后端。例如，浏览器请求 `/api/item/itemSearch`，后端收到的是 `/item/itemSearch`。

默认后端地址为 `http://127.0.0.1:8080`。如果后端使用其他端口，在项目根目录新建 `.env.local`，按实际地址填写并重启 Vite。

```dotenv
EMALL_API_TARGET=http://127.0.0.1:8081
```

如果首页提示商品加载失败，先直接访问[默认后端的商品查询接口](http://127.0.0.1:8080/item/itemSearch?currentPage=1&pageSize=5)。若接口返回了商品，检查代理地址和端口。若接口本身报错，检查后端日志和数据库连接。

## 构建与预览

```sh
npm run build
npm run preview
```

构建产物位于 `dist/`。部署静态文件时，在 Web 服务器上单独配置 `/api/` 反向代理，并让前端路由回退到 `index.html`，以便直接打开或刷新商品详情页。
