const cart = ["shoes", "pants", "kurta"];
//createOrder api and retutns us orderID
//this createOrder APi is a async operation
const promise = createOrder(cart); //orderiD
promise
  .then(function (orderId) {
    console.log(orderId);
    //proceedToPaymnent(orderId);
  })

  //Above we are handling success part if we resolve the promise

  //Now lets handle the failure case

  .catch(function (err) {
    console.log(err.message);
  });
//We are creating a createOrder API once you call this api
//it will create the promise and return the promise
//This is the consumer part of the code
//Now we will write producer part of the code

//Producer
//resolve and reject are functions given by JS
//whossoever is sending is the cart we will reject if cart is not valid
//if everything is successfull we will get some order id

function createOrder(cart) {
  const pr = new Promise(function (resolve, reject) {
    //createOrder
    //validateCart
    //orderId
    if (!validateCart(cart)) {
      const err = new Error("Cart is not valid");
      reject(err);
    }
    //logic for createOrder

    const orderId = "12345";
    if (orderId) {
      setTimeout(function () {
        resolve(orderId);
      }, 5000);
    }
  });
  return pr;
}

function validateCart(cart) {
  return false;
}

//we created this promise and we are consuming it above
