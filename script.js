// STEP 1: Search Food
function searchFood(item) {
    return new Promise((resolve, reject) => {
        console.log("🔍 Searching for", item);

        setTimeout(() => {
            let available = true;

            if (available) {
                resolve({ item, price: 250 });
            } else {
                reject("Item not available");
            }
        }, 2000);
    });
}

// STEP 2: Order Food
function orderFood(food) {
    return new Promise((resolve) => {
        console.log("📦 Ordering", food.item);

        setTimeout(() => {
            let orderId = Math.floor(Math.random() * 100000);
            resolve({ ...food, orderId });
        }, 3000);
    });
}

// STEP 3: Payment
function payment(order) {
    return new Promise((resolve, reject) => {
        console.log("💳 Payment processing for Order ID:", order.orderId);

        setTimeout(() => {
            let paymentSuccess = true;

            if (paymentSuccess) {
                resolve("Payment Successful");
            } else {
                reject("Payment Failed");
            }
        }, 3000);
    });
}

// MAIN FUNCTION
async function foodOrderApp(item) {
    try {
        const food = await searchFood(item);
        const order = await orderFood(food);
        const result = await payment(order);

        console.log("✅ Order Completed:", result);
    } catch (error) {
        console.log("❌ Error:", error);
    }
}

// FUNCTION CALL
foodOrderApp("Pizza");
