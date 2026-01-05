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