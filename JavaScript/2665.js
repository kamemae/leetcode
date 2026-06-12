/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    let currentCount = init;
    

    /*
        function increment() {
            return currentCount += 1;
        }

        function increment() {
            return currentCount -= 1;
        }

        function increment() {
            return currentCount = init;
        }

    */

    return {
        increment: () => currentCount += 1,
        decrement: () => currentCount -= 1,
        reset: () => currentCount = init,
    }
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */