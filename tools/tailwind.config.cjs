// Gera css/tailwind.css. Rode na pasta da LP sempre que usar uma classe nova do Tailwind no index.html:
//   npx -y tailwindcss@3.4.17 -c tools/tailwind.config.cjs -i tools/tailwind.input.css -o css/tailwind.css --minify
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT:'#e2272c', dark:'#c41f24', light:'#f04449', '50':'#fef2f2','100':'#fee2e3','200':'#fecaca' },
        dark:  { DEFAULT:'#242424', light:'#333333', lighter:'#444444' },
        gray:  { brand:'#dadada', light:'#f0f0f0', mid:'#b0b0b0' },
        wa:    { DEFAULT:'#25D366', hover:'#22C35E' },
      },
      fontFamily: { sans: ['Poppins','Poppins Fallback','system-ui','sans-serif'] },
      maxWidth: { container: '1300px' },
    },
  },
};
