console.log('ყავის კუთხე: script.js ჩაიტვირთა');
const cafeName = 'ყავის კუთხე';
const espressoPrice = 4;
const lattePrice = 6;

console.log('კაფე:', cafeName);
console.log('ესპრესო:', espressoPrice, '₾');
console.log('ლატე:', lattePrice, '₾');

let latteCups = 1;
let total = latteCups * lattePrice;
console.log('ლატე:', latteCups, 'ფინჯანი, ჯამი:', total, '₾');

latteCups = latteCups + 1;
total = latteCups * lattePrice;
console.log('ლატე:', latteCups, 'ფინჯანი, ჯამი:', total, '₾');

const customerName = prompt('რა გქვია?');
console.log('სტუმარი:', customerName);

alert('მადლობა, ' + customerName + '! შეკვეთა მზადდება.');
console.log('შეკვეთა მიღებულია. გადასახდელი:', total, '₾');