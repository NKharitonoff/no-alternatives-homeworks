import browserslist from "browserslist";
import {transform, browserslistToTargets} from "lightningcss";

const css = `
.container {
  display: flex;
  user-select: none;
  transition: all 0.3s ease;
}
 
.box {
  transform: rotate(45deg);
  backdrop-filter: blur(10px);
}
`
let targets = browserslistToTargets(browserslist('>= 0.25%'));
 
const result = transform({
  filename: "file.module.css",
  code: Buffer.from(css),
  cssModules: {
    pattern: "[name]__[local]__[hash]",
  },
  targets
});
 
console.log("\n=== Минифицированный CSS ===")
console.log(result.code.toString())