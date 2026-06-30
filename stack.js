function Stack() {
    const elements = [];

    function push(value) {
        return elements.push(value);

    }

    function pop() {
        return elements.pop();
    }

    function peek() {
        return elements[elements.length - 1];
    }

    function isEmpty() {
        return elements.length == 0;

    }

    function size() {
        return elements.length;

    }


    function clear() {
        elements.length = 0;

    }

    function values() {
        return elements;
    }




    return { push, pop, peek, isEmpty, size, clear, values };

}


module.exports = Stack;