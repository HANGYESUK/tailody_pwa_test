const postcss = require('postcss');
const tailwindcss = require('tailwindcss');
const autoprefixer = require('autoprefixer');
const fs = require('fs');
const path = require('path');

async function buildCSS() {
    // 모든 Tailwind 클래스를 포함하는 임시 CSS 파일 생성
    const tempCSSContent = `
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
  `;

    // PostCSS로 Tailwind CSS 처리
    const result = await postcss([
        tailwindcss({
            content: ['./src/**/*.{js,jsx,ts,tsx}'],
            // 필요한 Tailwind 설정 추가
        }),
        autoprefixer,
    ]).process(tempCSSContent, {
        from: undefined,
    });

    // 빌드된 CSS를 dist 폴더에 저장
    fs.mkdirSync('./dist', { recursive: true });
    fs.writeFileSync(
        path.join('./dist', 'styles.css'),
        result.css
    );
}

buildCSS();
