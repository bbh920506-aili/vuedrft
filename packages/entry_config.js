// 分离打包时的入口配置文件

const fs = require('fs');
const path = require('path');

let files = fs.readdirSync(path.resolve(__dirname, './components/'));

module.exports = files.filter(file => {
    const isCodeFile = /\.(js|vue)$/.test(file); // 仅保留JS/Vue文件
    const isHiddenFile = file.startsWith('.'); // 排除隐藏文件
    return isCodeFile && !isHiddenFile;
});
