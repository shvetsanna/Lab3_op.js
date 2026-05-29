function memoize(func, options = {}) {
    const maxSize = options.maxSize || 3;
    const cache = new Map();

    return function(x) {
        if (cache.has(x)) {
            console.log("Беремо з кешу");
            return cache.get(x);
        }

        console.log("Обчислюємо");

        const result = func(x);

        if (cache.size >= maxSize) {
            const firstKey = cache.keys().next().value;
            cache.delete(firstKey);
        }

        cache.set(x, result);

        return result;
    };
}

function square(n) {
    return n * n;
}

const memoSquare = memoize(square, {
    maxSize: 3
});

console.log(memoSquare(5));
console.log(memoSquare(5));
console.log(memoSquare(8));
console.log(memoSquare(10));
console.log(memoSquare(12));
console.log(memoSquare(8));