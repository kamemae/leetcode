/**
 * @param {Object|Array} obj
 * @return {boolean}
 * 
*/
var isEmpty = function(obj) {
    let keyCounter = 0;
    for(let key in obj) 
        keyConuter++;

    return (keyConuter > 0 ? false : true);
};