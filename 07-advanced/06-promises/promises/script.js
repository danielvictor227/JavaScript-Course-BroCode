/* Promise = An Object that manages asynchronous operations.
Wrap a Promise Object around {asynchronous code}
"I promise to return a value"
PENDING -> RESOLVED or REJECTED
new Promise((resolve, reject)) => {asynchoronous code} 

DO THESE CHORES IN ORDER

//1. WALK THE DOG
//2. CLEAN THE KITCHEN
// 3. TAKE OUT THE TRASH
// */

/* function walkDog(callback){
    setTimeout(() => {
        console.log("You walk the dog");
        callback();
    },1500)
}

function cleanKitchen(callback){
    setTimeout(() => {
        console.log("You clean the kitchen");
        callback();
    },2500)
}

function takeOutTrash(callback){
    setTimeout(() => {
        console.log("You take out the trash");
        callback();
    },500)
}

walkDog(() => {
    cleanKitchen(() => {
        takeOutTrash(() => console.log("You finished all the chores!"));
    })
}) */

function walkDog() {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogwalked = false;

            if(dogwalked){
                resolve("You walk the dog");
            }
            
            else{
                reject("You DID NOT walk the dog");
            }
        }, 2500);
    });
}


function cleanKitchen(callback) {


    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const kitchenCleaned = true;
            if(kitchenCleaned){
            resolve("You clean the kitchen");
            }
            else{
                reject("You DID'T cleaned the kitchen");
            }
        }, 2500);
    });
}


function takeOutTrash(callback) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashTakenOut = true;
            if(trashTakenOut){
                resolve("You take out the trash");
            }
            else{
                reject("You didn't taken out the trash");
            }
                        
            
        }, 500);
    });

}

walkDog().then(value => {console.log(value); return cleanKitchen()})
.then(value => {console.log(value); return takeOutTrash()})
.then(value => {console.log(value); console.log("You finished all the chores")})
.catch(error => console.error(error));