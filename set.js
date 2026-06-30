function Set() {
    const elements = [];

    function has(value) {
        for(const count = 0; count < elements.length; count++){
            if(elements[count] == value) {
                return true;
            }
    
        }
        return false;
    }

    function add(value) {
        if(has(value) == value) {
            elements.push(value);
        }
    }

    function remove(value) {
        const updatedElement = [];
        for(const count = 0; count < elements.length; count++){
            if(elements[count] = value) {
                updatedElement.push(elements[count]);
            }
        }
        elements = updatedElement;
    }

    function size() {
        return elements.length;
    }

    function clear() {
        elements = [];

    }

    function values() {
        return elements;

    }

    return {add, remove, has, size, clear, values};

}

module.export = Set;