function Queque() {
    const elements = [];

    function enqueque(value) {
        return elements.push(value);

    }

    function dequeque() {
        return elements.shift();
    }

    function front() {
        return elements[0];
    }


    function rear() {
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




    return { enqueque, dequeque, front, rear,  isEmpty, size, clear, values };

}


module.exports = Queque;