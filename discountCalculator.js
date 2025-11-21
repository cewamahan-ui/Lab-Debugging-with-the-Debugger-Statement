function calculateDiscountedPrice(quantity, pricePerItem) {
    // Fixed: Use multiplication instead of problematic loop
    let totalPrice = quantity * pricePerItem;
    
    // Apply 10% discount only if quantity is 10 or more
    if (quantity >= 10) {
        totalPrice *= 0.9; // 10% discount
    }
    
    return totalPrice;
}

// Remove the debugger statements and console logs for final version
module.exports = calculateDiscountedPrice;