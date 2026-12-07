/* Async / Await = Async = makes a function return a promise
await = makes an async function wait for a promise

Allows you rite asynchronous code in a synchoronous manner
Async doesn't have resolve or reject parameters
Everything after Await is placed in an event queue */

function walkDog() {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogwalked = false;

            if (dogwalked) {
                resolve("You walk the dog");
            }

            else {
                reject("You DID NOT walk the dog");
            }
        }, 2500);
    });
}


function cleanKitchen() {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const kitchenCleaned = true;
            if (kitchenCleaned) {
                resolve("You clean the kitchen");
            }
            else {
                reject("You DID'T cleaned the kitchen");
            }
        }, 2500);
    });
}


function takeOutTrash() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashTakenOut = true;
            if (trashTakenOut) {
                resolve("You take out the trash");
            }
            else {
                reject("You didn't taken out the trash");
            }


        }, 500);
    });

}

async function doChores() {
    try {
        const walkDogResult = await walkDog();
        console.log(walkDogResult);

        const cleanKitchenResult = await cleanKitchen();
        console.log(cleanKitchenResult);

        const takeOutTrashResult = await takeOutTrash();
        console.log(takeOutTrashResult);

        console.log("You finished all the chores!");
    }
    catch(error){
        console.error(error);
    }
}

doChores()