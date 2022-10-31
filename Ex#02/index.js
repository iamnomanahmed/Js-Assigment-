var ToUppercaseText ="upper case";
var resultOne = ToUppercaseText.toUpperCase()



var ToLowercaseText ="Lower case";
var resultTwo = ToLowercaseText.toLowerCase()
document.write(resultOne);
document.write("<br>");
document.write(resultTwo)

function toTitleCase(str) {
    return str.toLowerCase().split(' ').map(function (word) {
      return (word.charAt(0).toUpperCase() + word.slice(1));
    }).join(' ');
  }
  document.write("<br>");
  document.write(toTitleCase("Title Case"));