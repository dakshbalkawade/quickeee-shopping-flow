import test from 'node:test';
import assert from 'node:assert/strict';
import { formatINR, percentOff, couponSavings, deliveryFee, isValidUpiId, detectCardBrand, passesLuhn, isValidCard, isCodEligible, formatProductVariant, parseProductVariant, adjustCartQuantity } from '../src/commerce.js';

test('Indian currency formatting uses Indian grouping',()=>assert.equal(formatINR(12499),'₹12,499'));
test('discount percentage is rounded to nearest integer',()=>assert.equal(percentOff(2499,3499),29));
test('flat coupon is unavailable below minimum and applies above it',()=>{const c={kind:'flat',value:200,min:1499};assert.equal(couponSavings(1498,c),0);assert.equal(couponSavings(2499,c),200)});
test('percentage coupon respects its cap',()=>assert.equal(couponSavings(5000,{kind:'percent',value:15,cap:300,min:1999}),300));
test('free delivery applies only above ₹999',()=>{assert.equal(deliveryFee(999),49);assert.equal(deliveryFee(1000),0)});
test('UPI ID validation accepts common handles and rejects malformed values',()=>{assert.equal(isValidUpiId('daksh@okaxis'),true);assert.equal(isValidUpiId('not-a-upi'),false)});
test('card network detection recognises Visa, Mastercard and RuPay',()=>{assert.equal(detectCardBrand('4111111111111111'),'VISA');assert.equal(detectCardBrand('5555555555554444'),'MASTERCARD');assert.equal(detectCardBrand('6082012345678901'),'RUPAY')});
test('Luhn checksum accepts a valid demo number and rejects a typo',()=>{assert.equal(passesLuhn('4111111111111111'),true);assert.equal(passesLuhn('4111111111111112'),false)});
test('card validation rejects expired and incomplete cards',()=>{assert.equal(isValidCard({number:'4111111111111111',expiry:'12/29',cvv:'123',name:'Daksh'},new Date(2026,11,19)),true);assert.equal(isValidCard({number:'4111111111111111',expiry:'01/24',cvv:'123',name:'Daksh'},new Date(2026,11,19)),false)});
test('COD is only eligible strictly below ₹5,000',()=>{assert.equal(isCodEligible(4999),true);assert.equal(isCodEligible(5000),false)});

test('product variants preserve both selected size and colour',()=>{
  const sizes=['S','M','L'];
  const colors=['Ink','Ash','Moss'];
  const value=formatProductVariant('M','Moss');
  assert.equal(value,'M · Moss');
  assert.deepEqual(parseProductVariant(value,sizes,colors),{size:'M',color:'Moss'});
});

test('legacy size-only cart variants migrate to the first available colour',()=>{
  assert.deepEqual(parseProductVariant('UK 8',['UK 7','UK 8'],['Signal red','Bone']),{size:'UK 8',color:'Signal red'});
});

test('bag quantity controls update the matching product and variant only',()=>{
  const cart=[
    {productId:10,variant:'One size · Natural',qty:1},
    {productId:11,variant:'M · Cream',qty:1}
  ];
  const increased=adjustCartQuantity(cart,10,'One size · Natural',1);
  assert.equal(increased[0].qty,2);
  assert.equal(increased[1].qty,1);
  const decreased=adjustCartQuantity(increased,10,'One size · Natural',-1);
  assert.equal(decreased[0].qty,1);
  const removed=adjustCartQuantity(decreased,10,'One size · Natural',-1);
  assert.deepEqual(removed,[cart[1]]);
});
test('missing cart line and zero delta do not alter the cart',()=>{
  const cart=[{productId:1,variant:'M · Ink',qty:2}];
  assert.equal(adjustCartQuantity(cart,2,'L · Ash',1),cart);
  assert.equal(adjustCartQuantity(cart,1,'M · Ink',0)[0].qty,2);
});
