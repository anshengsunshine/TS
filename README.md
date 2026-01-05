基础编译方式

全局下编辑TS文件：
npm install typescript -g
* 输入 tsc --init，生成tsconfig.json
* 新建 1.ts 文件
* 在终端输入 tsc
但不能每一次代码的更新都重新运行，此时需要另一个包：ts-node
在终端输入npm install ts-node -g


搭建更便捷的编译环境：Rollup
本次学习并不涉及样式和静态资源，仅仅是JS/TS的纯脚本打包。

初始化
* 用 npm init -y 生成 package.json
* 安装必要依赖包

替代方案
* 复杂项目可以用webpack
* Vue 用 vite

优势
相比直接用ts-node或者tsc命令更符合现代工程开发规范

搭建依赖（是开发环境，记得加 -D）
npm install  typescript  rollup rollup-plugin-typescript2 @rollup/plugin-node-resolve rollup-plugin-serve -D
typescript：ts的核心编译器
rollup：模块打包工具
rollup-plugin-typescript2：把Rollup和TS关联起来的集成插件
@rollup/plugin-node-resolve：用rollup来解析第三方模块，第三方模块是node module中的，即用该插件来解析第三方模块
rollup-plugin-serve：启动本地开发服务
以上这些是本地开发服务，所以加上 -d

开发rollup需要建一个配置文件：rollup.config.js
修改package.json中的
"scripts": {
    "dev": "rollup -c -w"
  },
  "type": "module",
rollup是被执行时的文件；
-c：使用某个配置文件；
-w：实时监控文件变化持续打包；
type改成module，表示将使用ES6的语法，可以用 import 导入相关文件，但不支持 __filename 和 __dirname

rollup.config.js配置如下：
import ts from 'rollup-plugin-typescript2'; //  引入ts插件，用于编译ts文件
import serve from 'rollup-plugin-serve';  // 引入serve插件，用于本地服务器
import { nodeResolve } from '@rollup/plugin-node-resolve';  // 引入node-resolve插件，用于解析node_modules中的模块
import { fileURLToPath } from 'url' // 引入fileURLToPath函数，用于获取当前文件的绝对路径
import { dirname, format, resolve } from 'path' // 引入path模块，用于处理文件路径

const __filename = fileURLToPath(import.meta.url) // 获取当前文件的绝对路径
const __dirname = dirname(__filename) // 获取当前文件所在的文件夹  绝对路径

console.log(__dirname, __filename)

export default {
    input: resolve(__dirname, 'src/index.ts'), // 入口文件
    output: {
        format: 'iife', // 输出格式 立即执行函数
        file: resolve(__dirname, 'dist/bundle.js'), // 输出文件
        sourcemap: true // 生成sourcemap文件，方便调试
    },
    plugins: [
        nodeResolve({
            extensions: ['.js', '.ts'], // 解析的文件扩展名
        }), // 解析node_modules中的模块
        ts({
            tsconfig: resolve(__dirname, 'tsconfig.json'), // 指定tsconfig.json文件位置
            clean: true // 每次编译前清理缓存 
        }),
        serve({
            open: true,
            port: 3000,
            openPage: "/public/index.html",
        })
    ]
}
其中，新建了src/index.ts 和 public/index.html 文件
public/index.html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h1>hello rollup</h1>
    <script src="/dist/bundle.js"></script>
</body>
</html>
src/index.ts
const a :string = "Hello, World!";
console.log(a);
