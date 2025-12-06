/** @type {import("prettier").Config} */
export default {
  // 每行最大字符数
  printWidth: 80,
  // 使用空格而非制表符
  useTabs: false,
  // 缩进宽度
  tabWidth: 2,
  // 语句末尾添加分号
  semi: true,
  // 使用单引号
  singleQuote: true,
  // JSX 中使用双引号
  jsxSingleQuote: false,
  // 箭头函数单参数省略括号
  arrowParens: 'avoid',
  // 对象字面量括号内添加空格
  bracketSpacing: true,
  // 不添加尾随逗号
  trailingComma: 'none',
  // Markdown 文本不换行
  proseWrap: 'never',
  // Tailwind CSS 类名排序插件
  plugins: ['prettier-plugin-tailwindcss']
};
