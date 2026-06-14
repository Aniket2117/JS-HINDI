const name = "Aniket"
const repoCount = 20

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('Aniket-hc-er')
// console.log(gameName[0]);
// console.log(gameName.__proto__);
// console.log(gameName.length);
// console.log(gameName.toLowerCase());
// console.log(gameName.toUpperCase());


const newstringone = "   aniket    "
console.log(newstringone);
console.log(newstringone.trim());
console.log(gameName.split('-'));


// | Method                | Meaning / Use                                       | Example                               |
// | --------------------- | --------------------------------------------------- | ------------------------------------- |
// | `anchor()`            | Creates an HTML anchor                              | `"text".anchor("id")`                 |
// | `at()`                | Gets character at index (supports negative indexes) | `"Hello".at(-1)` → `"o"`              |
// | `big()`               | Wraps string in `<big>` tag (deprecated)            | `"Hi".big()`                          |
// | `blink()`             | Makes text blink in HTML (deprecated)               | `"Hi".blink()`                        |
// | `bold()`              | Wraps string in `<b>` tag                           | `"Hi".bold()`                         |
// | `charAt()`            | Returns character at position                       | `"Hello".charAt(1)` → `"e"`           |
// | `charCodeAt()`        | Returns Unicode value of character                  | `"A".charCodeAt(0)` → `65`            |
// | `codePointAt()`       | Returns Unicode code point                          | `"😀".codePointAt(0)`                 |
// | `concat()`            | Joins strings                                       | `"Hello".concat(" World")`            |
// | `endsWith()`          | Checks ending text                                  | `"Hello".endsWith("lo")`              |
// | `fixed()`             | Wraps in `<tt>` tag (deprecated)                    | `"Hi".fixed()`                        |
// | `fontcolor()`         | Changes font color in HTML                          | `"Hi".fontcolor("red")`               |
// | `fontsize()`          | Changes font size in HTML                           | `"Hi".fontsize(5)`                    |
// | `includes()`          | Checks if substring exists                          | `"Hello".includes("ell")`             |
// | `indexOf()`           | First position of substring                         | `"Hello".indexOf("l")`                |
// | `isWellFormed()`      | Checks valid Unicode string                         | `"Hello".isWellFormed()`              |
// | `italics()`           | Wraps in `<i>` tag                                  | `"Hi".italics()`                      |
// | `lastIndexOf()`       | Last position of substring                          | `"Hello".lastIndexOf("l")`            |
// | `link()`              | Creates HTML link                                   | `"Google".link("https://google.com")` |
// | `localeCompare()`     | Compares strings                                    | `"a".localeCompare("b")`              |
// | `match()`             | Matches regex                                       | `"abc".match(/a/)`                    |
// | `matchAll()`          | Gets all regex matches                              | `"a1b2".matchAll(/\d/g)`              |
// | `normalize()`         | Unicode normalization                               | `"é".normalize()`                     |
// | `padEnd()`            | Adds characters at end                              | `"5".padEnd(3,"0")` → `"500"`         |
// | `padStart()`          | Adds characters at start                            | `"5".padStart(3,"0")` → `"005"`       |
// | `repeat()`            | Repeats string                                      | `"Hi".repeat(3)`                      |
// | `replace()`           | Replaces first match                                | `"Hi Hi".replace("Hi","Bye")`         |
// | `replaceAll()`        | Replaces all matches                                | `"Hi Hi".replaceAll("Hi","Bye")`      |
// | `search()`            | Searches regex                                      | `"Hello".search(/e/)`                 |
// | `slice()`             | Extracts part of string                             | `"Hello".slice(1,4)`                  |
// | `small()`             | Wraps in `<small>` tag                              | `"Hi".small()`                        |
// | `split()`             | Converts string to array                            | `"a,b,c".split(",")`                  |
// | `startsWith()`        | Checks starting text                                | `"Hello".startsWith("He")`            |
// | `strike()`            | Strikethrough HTML                                  | `"Hi".strike()`                       |
// | `sub()`               | Subscript HTML                                      | `"H2O".sub()`                         |
// | `substr()`            | Extracts substring (deprecated)                     | `"Hello".substr(1,3)`                 |
// | `substring()`         | Extracts text between indexes                       | `"Hello".substring(1,4)`              |
// | `sup()`               | Superscript HTML                                    | `"x2".sup()`                          |
// | `toLocaleLowerCase()` | Lowercase based on locale                           | `"HELLO".toLocaleLowerCase()`         |
// | `toLocaleUpperCase()` | Uppercase based on locale                           | `"hello".toLocaleUpperCase()`         |
// | `toLowerCase()`       | Converts to lowercase                               | `"HELLO".toLowerCase()`               |
// | `toString()`          | Converts to string                                  | `num.toString()`                      |
// | `toUpperCase()`       | Converts to uppercase                               | `"hello".toUpperCase()`               |
// | `toWellFormed()`      | Converts invalid Unicode to valid                   | `"text".toWellFormed()`               |
// | `trim()`              | Removes spaces from both ends                       | `" Hello ".trim()`                    |
// | `trimEnd()`           | Removes spaces from end                             | `" Hello ".trimEnd()`                 |
// | `trimStart()`         | Removes spaces from start                           | `" Hello ".trimStart()`               |
// | `valueOf()`           | Returns primitive string value                      | `"Hello".valueOf()`                   |
// | `[Symbol.iterator]()` | Allows looping through characters                   | `for (let c of "Hello")`              |

// ### Most Important Methods for Interviews and Development

// 1. `charAt()`
// 2. `includes()`
// 3. `indexOf()`
// 4. `slice()`
// 5. `substring()`
// 6. `split()`
// 7. `replace()`
// 8. `replaceAll()`
// 9. `startsWith()`
// 10. `endsWith()`
// 11. `toUpperCase()`
// 12. `toLowerCase()`
// 13. `trim()`
// 14. `concat()`
// 15. `repeat()`
