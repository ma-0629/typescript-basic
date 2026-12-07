"use strict";
const calculateTotal = (price, shippingFee) => {
    if (typeof shippingFee === 'undefined') {
        return price;
    }
    return price + shippingFee;
};
console.log(calculateTotal(1000));
console.log(calculateTotal(1000, 200));
//# sourceMappingURL=function.js.map